"use client";

import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { Clase } from "./ClassList";

export function Schedule({ clases }: { clases: Clase[] }) {
  const [mes, setMes] = useState(new Date(2027, 4, 1)); // mayo (enero es 0)
  const [elegido, setElegido] = useState("23/05/2027");

  const anio = mes.getFullYear();
  const numeroMes = mes.getMonth();
  const inicio = 1 - mes.getDay(); // retrocede hasta el domingo

  const dias = Array.from({ length: 42 }, (_, i) => new Date(anio, numeroMes, inicio + i));
  const formato = (d: Date) =>
    d.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" });
  const delDia = clases.filter((c) => c.fecha === elegido);

  return (
    <section>
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <CalendarDays className="size-6 text-principal" aria-hidden />
          Cronograma
        </h2>
        <div className="flex items-center rounded-full border border-principal/15 bg-superficie">
          <button type="button" aria-label="Mes anterior" className="p-3" onClick={() => setMes(new Date(anio, numeroMes - 1, 1))}>
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <p className="w-32 text-center text-sm font-bold first-letter:uppercase">
            {mes.toLocaleDateString("es-AR", { month: "long", year: "numeric" })}
          </p>
          <button type="button" aria-label="Mes siguiente" className="p-3" onClick={() => setMes(new Date(anio, numeroMes + 1, 1))}>
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <div className="mt-2 rounded-2xl bg-superficie p-3 shadow-sm">
        <div className="grid grid-cols-7 text-center">
          {["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"].map((d) => (
            <span key={d} className="text-sm font-bold text-texto-suave">{d}</span>
          ))}

          {dias.map((dia) => {
            const fecha = formato(dia);
            const tieneClase = clases.some((c) => c.fecha === fecha);

            return (
              <button
                key={fecha}
                type="button"
                onClick={() => setElegido(fecha)}
                aria-pressed={fecha === elegido}
                aria-label={tieneClase ? `${fecha}, con clase` : fecha}
                className={`mx-auto flex size-10 flex-col items-center justify-center rounded-full font-bold ${
                  fecha === elegido ? "bg-secundario text-white" : dia.getMonth() !== numeroMes ? "text-texto-suave/60" : ""
                }`}
              >
                {dia.getDate()}
                {tieneClase && <span className="size-1.5 rounded-full bg-current" aria-hidden />}
              </button>
            );
          })}
        </div>

        <div className="mt-2 rounded-xl bg-verde-suave/60 p-3 text-sm font-bold">
          {delDia.length === 0
            ? "No hay clases este día"
            : delDia.map((c) => <p key={c.numero}>Clase {c.numero}</p>)}
        </div>
      </div>
    </section>
  );
}