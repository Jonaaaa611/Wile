"use client";

import { SwipeCard } from "./SwipeCard";
import Link from "next/link";
import { useState } from "react";

export type Alumno = { numero: number; nombre: string; curso: string };

const boton = "min-h-16 rounded-xl border border-principal text-lg font-bold disabled:opacity-40";

export function TakeAttendance({ alumnos, claseId }: { alumnos: Alumno[]; claseId: string }) {
  // Una respuesta por alumno ya marcado: true = presente, false = ausente
  const [respuestas, setRespuestas] = useState<boolean[]>([]);

  const alumno = alumnos[respuestas.length]; // el próximo sin marcar
  const presentes = respuestas.filter(Boolean).length;
  const marcar = (presente: boolean) => setRespuestas([...respuestas, presente]);
  const corregir = (indice: number) =>
  setRespuestas(respuestas.map((r, i) => (i === indice ? !r : r)));

  const confirmar = async () => {
    if (!window.confirm("¿Guardar la lista?")) return;
    try {
      const res = await fetch(`/api/clases/${claseId}/asistencias`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(alumnos.map((a, i) => ({ numero: a.numero, presente: respuestas[i] }))),
      });
      if (!res.ok) throw new Error();
      window.alert("Lista guardada.");
    } catch {
      window.alert("No se pudo guardar. Probá de nuevo.");
    }
  };
  return (
    <div className="space-y-4">
      <p className="text-center font-bold">
        {respuestas.length} de {alumnos.length} marcados · Faltan {alumnos.length - respuestas.length}
      </p>
      <progress value={respuestas.length} max={alumnos.length} className="w-full accent-principal" aria-label="Progreso" />

      {alumno ? (
        <>
          <SwipeCard key={alumno.numero} onSwipe={marcar}>
            <p className="text-texto-suave">N.º {alumno.numero}</p>
            <h2 className="my-2 text-3xl font-bold">{alumno.nombre}</h2>
            <p className="text-lg">{alumno.curso}</p>
            </SwipeCard>

          <div className="grid grid-cols-2 gap-3">
            <button type="button" className={`${boton} bg-superficie`} onClick={() => marcar(false)}>
              Ausente
            </button>
            <button type="button" className={`${boton} bg-principal text-white`} onClick={() => marcar(true)}>
              Presente
            </button>
          </div>
        </>
      ) : (
        <section className="rounded-2xl border border-principal/20 bg-superficie p-4">
  <h2 className="text-xl font-bold">Revisá la lista</h2>
  <p>Presentes: {presentes} · Ausentes: {respuestas.length - presentes}</p>
  <p className="text-sm text-texto-suave">Tocá un estado para cambiarlo.</p>

  <ul className="my-3 divide-y divide-principal/15">
    {alumnos.map((a, i) => (
      <li key={a.numero} className="flex items-center justify-between gap-2 py-2">
        <span>{a.numero}. {a.nombre}</span>
        <button type="button" onClick={() => corregir(i)} className="min-h-12 w-28 rounded-xl border border-principal font-bold">
          {respuestas[i] ? "Presente" : "Ausente"}
        </button>
      </li>
    ))}
  </ul>

  <button type="button" onClick={confirmar} className={`${boton} w-full bg-principal text-white`}>
    Confirmar lista
  </button>
</section>
      )}

      <button
        type="button"
        className={`${boton} w-full bg-superficie`}
        disabled={respuestas.length === 0}
        onClick={() => setRespuestas(respuestas.slice(0, -1))}
      >
        Deshacer
      </button>

      <Link href="/" className="block py-3 text-center font-bold underline">
        Volver al panel
      </Link>
    </div>
  );
}