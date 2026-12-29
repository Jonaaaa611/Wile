"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { CancelClass } from "./CancelClass";
import { ClassCard } from "./ClassCard";
import { PendingAttendance } from "./PendingAttendance";

// Datos de ejemplo: después van a venir del backend
export type Curso = {
  id: number;
  materia: string;
  curso: string;
  horario: string;
  turno: string;
  total: number;
  presentes: number;
  ausentes: number;
  tomada: boolean;
};
const flecha =
  "flex size-12 items-center justify-center rounded-xl border border-principal/30 bg-superficie disabled:opacity-30";

export function ClassSelector({ cursos }: { cursos: Curso[] })  {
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
      <PendingAttendance
        key={`lista-${clase.id}`}
        claseId={clase.id}
        total={clase.total}
        presentes={clase.presentes}
        ausentes={clase.ausentes}
        tomada={clase.tomada}
      />
      <CancelClass key={`cancelar-${clase.id}`} materia={`${clase.materia} ${clase.curso}`} />
    </div>
  );
}