import os
from datetime import date
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import URL, create_engine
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

    # Una fila por clase, día y alumno
    clase_id: Mapped[int] = mapped_column(primary_key=True)
    fecha: Mapped[date] = mapped_column(primary_key=True)
    numero: Mapped[int] = mapped_column(primary_key=True)
    presente: Mapped[bool]


Base.metadata.create_all(engine)