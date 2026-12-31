from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from datetime import date
from sqlalchemy import delete, select
from sqlalchemy.orm import Session
from app.database import Asistencia, engine

app = FastAPI(title="Wile API")

# Alumnos inventados hasta tener base de datos
ALUMNOS = {
    1: ["Lucía Ferreyra", "Tomás Quiroga", "Martina Olivares", "Benjamín Sosa", "Camila Ledesma"],
    2: ["Joaquín Peralta", "Valentina Ríos", "Santiago Molina", "Julieta Paredes", "Franco Villalba"],
    3: ["Agustina Correa", "Mateo Bustos", "Sofía Arrieta", "Lautaro Cabrera", "Milagros Ponce"],
}

CLASES = [
    {"id": 1, "materia": "Matemática", "curso": "4° A", "horario": "08:00 a 10:00", "turno": "mañana"},
    {"id": 2, "materia": "Matemática", "curso": "5° B", "horario": "14:00 a 16:00", "turno": "tarde"},
    {"id": 3, "materia": "Matemática", "curso": "6° A", "horario": "16:15 a 18:15", "turno": "tarde"},
]


class Respuesta(BaseModel):
    numero: int
    presente: bool





@app.get("/salud")
def salud():
    return {"estado": "ok"}


@app.get("/clases")
@app.get("/clases")
def listar_clases():
    resultado = []
    for clase in CLASES:
        with Session(engine) as db:
            lista = db.scalars(select(Asistencia.presente).where(
                Asistencia.clase_id == clase["id"], Asistencia.fecha == date.today()
            )).all()
        presentes = sum(lista)
        resultado.append({
            **clase,
            "total": len(ALUMNOS[clase["id"]]),
            "presentes": presentes,
            "ausentes": len(lista) - presentes,
            "tomada": len(lista) > 0,
        })
    return resultado


@app.get("/clases/{clase_id}/alumnos")
def listar_alumnos(clase_id: int):
    curso = next((c["curso"] for c in CLASES if c["id"] == clase_id), None)
    if curso is None:
        raise HTTPException(status_code=404, detail="Clase no encontrada")
    return [
        {"numero": n, "nombre": nombre, "curso": curso}
        for n, nombre in enumerate(ALUMNOS[clase_id], start=1)
    ]


@app.post("/clases/{clase_id}/asistencias")
def guardar_asistencias(clase_id: int, lista: list[Respuesta]):
    if clase_id not in ALUMNOS:
        raise HTTPException(status_code=404, detail="Clase no encontrada")
    esperados = list(range(1, len(ALUMNOS[clase_id]) + 1))
    if sorted(r.numero for r in lista) != esperados:
        raise HTTPException(status_code=422, detail="La lista está incompleta o repetida")

    hoy = date.today()
    with Session(engine) as db:
        # Si ya se había pasado lista hoy, se reemplaza
        db.execute(delete(Asistencia).where(Asistencia.clase_id == clase_id, Asistencia.fecha == hoy))
        db.add_all(
            Asistencia(clase_id=clase_id, fecha=hoy, numero=r.numero, presente=r.presente)
            for r in lista
        )
        db.commit()
    return {"guardada": True}