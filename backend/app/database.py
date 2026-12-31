import os
from datetime import date
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import URL, ForeignKey, UniqueConstraint, create_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

load_dotenv(Path(__file__).resolve().parents[2] / ".env")

engine = create_engine(URL.create(
    "postgresql+psycopg",
    username=os.environ["POSTGRES_USER"],
    password=os.environ["POSTGRES_PASSWORD"],
    host="127.0.0.1",
    port=5432,
    database=os.environ["POSTGRES_DB"],
))


class Base(DeclarativeBase):
    pass



class Asistencia(Base):

    __tablename__ = "asistencias"
    
    clase_id: Mapped[int] = mapped_column(primary_key=True)
    fecha: Mapped[date] = mapped_column(primary_key=True)
    numero: Mapped[int] = mapped_column(primary_key=True)
    presente: Mapped[bool]


class Clase(Base):
    __tablename__ = "clases"

    id: Mapped[int] = mapped_column(primary_key=True)
    materia: Mapped[str]
    curso: Mapped[str]
    horario: Mapped[str]
    turno: Mapped[str]


class Alumno(Base):
    __tablename__ = "alumnos"
    __table_args__ = (UniqueConstraint("clase_id", "numero"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    clase_id: Mapped[int] = mapped_column(ForeignKey("clases.id"))
    numero: Mapped[int]
    nombre: Mapped[str]

class Usuario(Base):
    __tablename__ = "usuarios"

    id: Mapped[int] = mapped_column(primary_key=True)
    correo: Mapped[str] = mapped_column(unique=True)
    nombre: Mapped[str]
    rol: Mapped[str]  # profesor, preceptor o alumno
    clave_hash: Mapped[str]