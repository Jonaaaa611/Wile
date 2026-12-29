from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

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


listas: dict[int, list[Respuesta]] = {}  # se borra al reiniciar


@app.get("/salud")
def salud():
    return {"estado": "ok"}


@app.get("/clases")
def listar_clases():
    resultado = []
    for clase in CLASES:
        lista = listas.get(clase["id"], [])
        presentes = sum(r.presente for r in lista)
        resultado.append({
            **clase,
            "total": len(ALUMNOS[clase["id"]]),
            "presentes": presentes,
            "ausentes": len(lista) - presentes,
            "tomada": clase["id"] in listas,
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
    listas[clase_id] = lista
    return {"guardada": True}