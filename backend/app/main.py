from fastapi import FastAPI, HTTPException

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


@app.get("/salud")
def salud():
    return {"estado": "ok"}


@app.get("/clases")
def listar_clases():
    return [{**clase, "total": len(ALUMNOS[clase["id"]])} for clase in CLASES]


@app.get("/clases/{clase_id}/alumnos")
def listar_alumnos(clase_id: int):
    curso = next((c["curso"] for c in CLASES if c["id"] == clase_id), None)
    if curso is None:
        raise HTTPException(status_code=404, detail="Clase no encontrada")
    return [
        {"numero": n, "nombre": nombre, "curso": curso}
        for n, nombre in enumerate(ALUMNOS[clase_id], start=1)
    ]