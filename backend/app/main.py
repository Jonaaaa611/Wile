from datetime import date

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.database import Alumno, Asistencia, Clase, engine

app = FastAPI(title="Wile API")


class Respuesta(BaseModel):
    numero: int
    presente: bool


def alumnos_de(db: Session, clase_id: int):
    return db.scalars(select(Alumno).where(Alumno.clase_id == clase_id).order_by(Alumno.numero)).all()


@app.get("/salud")
def salud():
    return {"estado": "ok"}


@app.get("/clases")
def listar_clases():
    with Session(engine) as db:
        resultado = []
        for clase in db.scalars(select(Clase).order_by(Clase.id)):
            lista = db.scalars(select(Asistencia.presente).where(
                Asistencia.clase_id == clase.id, Asistencia.fecha == date.today()
            )).all()
            resultado.append({
                "id": clase.id,
                "materia": clase.materia,
                "curso": clase.curso,
                "horario": clase.horario,
                "turno": clase.turno,
                "total": len(alumnos_de(db, clase.id)),
                "presentes": sum(lista),
                "ausentes": len(lista) - sum(lista),
                "tomada": len(lista) > 0,
            })
        return resultado


@app.get("/clases/{clase_id}/alumnos")
def listar_alumnos(clase_id: int):
    with Session(engine) as db:
        clase = db.get(Clase, clase_id)
        if clase is None:
            raise HTTPException(status_code=404, detail="Clase no encontrada")
        return [
            {"numero": a.numero, "nombre": a.nombre, "curso": clase.curso}
            for a in alumnos_de(db, clase_id)
        ]


@app.post("/clases/{clase_id}/asistencias")
def guardar_asistencias(clase_id: int, lista: list[Respuesta]):
    with Session(engine) as db:
        esperados = [a.numero for a in alumnos_de(db, clase_id)]
        if not esperados:
            raise HTTPException(status_code=404, detail="Clase no encontrada o sin alumnos")
        if sorted(r.numero for r in lista) != esperados:
            raise HTTPException(status_code=422, detail="La lista está incompleta o repetida")

        hoy = date.today()
        db.execute(delete(Asistencia).where(Asistencia.clase_id == clase_id, Asistencia.fecha == hoy))
        db.add_all(
            Asistencia(clase_id=clase_id, fecha=hoy, numero=r.numero, presente=r.presente)
            for r in lista
        )
        db.commit()
    return {"guardada": True}