import { Calculator, CalendarDays, Check, Clock, X } from "lucide-react";

type Props = {
  materia: string;
  fecha: string;
  turno: string;
};

const boton = "min-h-12 rounded-xl border px-2 text-sm font-bold leading-tight";
const normal = `${boton} border-principal/30 bg-superficie`;

export function ClassCard({ materia, fecha, turno }: Props) {
  return (
    <section className="rounded-2xl border border-principal/20 bg-superficie p-4">
      <h2 className="text-lg font-bold">{materia}</h2>
      <p className="text-sm text-texto-suave">
        {fecha} · Turno {turno} · Activa
      </p>

      <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] gap-2">
        <button type="button" className={normal}>Llegó tarde</button>
        <button type="button" className={`${boton} border-principal bg-principal text-white`}>
          Asistencia normal
        </button>
        <button type="button" className={normal}>Faltó</button>
      </div>
    </section>
  );
}