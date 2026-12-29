"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { CancelClass } from "./CancelClass";
import { ClassCard } from "./ClassCard";
import { PendingAttendance } from "./PendingAttendance";

// Datos de ejemplo: después van a venir del backend
const cursos = [
  { id: 1, materia: "Matemática", curso: "4° A", horario: "08:00 a 10:00", turno: "mañana", total: 25 },
  { id: 2, materia: "Matemática", curso: "5° B", horario: "14:00 a 16:00", turno: "tarde", total: 30 },
  { id: 3, materia: "Matemática", curso: "6° A", horario: "16:15 a 18:15", turno: "tarde", total: 22 },
];

const flecha =
  "flex size-12 items-center justify-center rounded-xl border border-principal/30 bg-superficie disabled:opacity-30";

export function ClassSelector() {
  const [posicion, setPosicion] = useState(0);
  const clase = cursos[posicion];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <button type="button" aria-label="Clase anterior" className={flecha} disabled={posicion === 0} onClick={() => setPosicion(posicion - 1)}>
          <ChevronLeft aria-hidden />
        </button>
        <p aria-live="polite" className="text-center font-bold">
          {clase.curso} · {clase.horario}
          <span className="block text-sm font-normal text-texto-suave">
            Clase {posicion + 1} de {cursos.length}
          </span>
        </p>
        <button type="button" aria-label="Clase siguiente" className={flecha} disabled={posicion === cursos.length - 1} onClick={() => setPosicion(posicion + 1)}>
          <ChevronRight aria-hidden />
        </button>
      </div>

      <ClassCard key={clase.id} materia={clase.materia} fecha="23 de mayo de 2027" turno={clase.turno} />
      <PendingAttendance total={clase.total} presentes={0} ausentes={0} />
      <CancelClass key={`cancelar-${clase.id}`} materia={`${clase.materia} ${clase.curso}`} />
    </div>
  );
}