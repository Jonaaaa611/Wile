from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import Alumno, Clase, engine

# Datos inventados para probar
CURSOS = [
    ("4° A", "08:00 a 10:00", "mañana", ["Lucía Ferreyra", "Tomás Quiroga", "Martina Olivares", "Benjamín Sosa", "Camila Ledesma"]),
    ("5° B", "14:00 a 16:00", "tarde", ["Joaquín Peralta", "Valentina Ríos", "Santiago Molina", "Julieta Paredes", "Franco Villalba"]),
    ("6° A", "16:15 a 18:15", "tarde", ["Agustina Correa", "Mateo Bustos", "Sofía Arrieta", "Lautaro Cabrera", "Milagros Ponce"]),
]

with Session(engine) as db:
    if db.scalar(select(Clase)):
        print("Ya había datos, no se cargó nada.")
    else:
        for curso, horario, turno, nombres in CURSOS:
            clase = Clase(materia="Matemática", curso=curso, horario=horario, turno=turno)
            db.add(clase)
            db.flush()  # para que la clase ya tenga su id
            db.add_all(Alumno(clase_id=clase.id, numero=n, nombre=nombre) for n, nombre in enumerate(nombres, 1))
        db.commit()
        print("Datos cargados.")