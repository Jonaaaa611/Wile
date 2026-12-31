
from getpass import getpass

from pwdlib import PasswordHash
from sqlalchemy.orm import Session

from app.database import Usuario, engine

correo = input("Correo: ").strip().lower()
nombre = input("Nombre: ").strip()
clave = getpass("Contraseña (mínimo 8): ")

if not correo or not nombre or len(clave) < 8:
    raise SystemExit("Faltan datos o la contraseña es muy corta.")

with Session(engine) as db:
    db.add(Usuario(
        correo=correo,
        nombre=nombre,
        rol="profesor",
        clave_hash=PasswordHash.recommended().hash(clave),
    ))
    db.commit()

print("Profesor creado.")