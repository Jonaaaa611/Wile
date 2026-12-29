from fastapi import FastAPI

app = FastAPI(title="Wile API")

@app.get("/salud")
def salud():
    return {"estado": "ok"}

# Datos de ejemplo: después van a salir de la base de datos
@app.get("/clases")
def listar_clases():
    return [
        {"id": 1, "materia": "Matemática", "curso": "4° A", "horario": "08:00 a 10:00", "turno": "mañana", "total": 25},
        {"id": 2, "materia": "Matemática", "curso": "5° B", "horario": "14:00 a 16:00", "turno": "tarde", "total": 30},
        {"id": 3, "materia": "Matemática", "curso": "6° A", "horario": "16:15 a 18:15", "turno": "tarde", "total": 22},
    ]