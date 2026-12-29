import { Calculator, CalendarDays, Check, Clock, X } from "lucide-react";

type Props = {
  materia: string;
  fecha: string;
  turno: string;
};

const boton =
  "flex min-h-14 items-center justify-center gap-1.5 rounded-xl border px-2 text-sm font-bold leading-tight";

export function ClassCard({ materia, fecha, turno }: Props) {
  return (
    <section className="flex overflow-hidden rounded-2xl border border-principal/10 bg-superficie shadow-sm">
      <div className="flex w-16 shrink-0 items-center justify-center bg-principal">
        <Calculator className="size-9 text-white" aria-hidden />
      </div>

      <div className="min-w-0 flex-1 p-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h2 className="text-lg font-bold">{materia}</h2>
          <span className="flex items-center gap-2 rounded-full bg-verde-suave px-3 py-1 text-sm font-bold">
            <span className="size-3 rounded-full bg-secundario" aria-hidden />
            Activa
          </span>
        </div>

        <p className="mt-1 flex items-center gap-2 text-sm text-texto-suave">
          <CalendarDays className="size-4" aria-hidden />
          {fecha} · Turno {turno}
        </p>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <button type="button" className={`${boton} border-secundario/30 bg-verde-suave`}>
            <Clock className="size-5 shrink-0" aria-hidden />
            Llegó tarde
          </button>
          <button type="button" className={`${boton} border-principal bg-principal text-white`}>
            <Check className="size-5 shrink-0" aria-hidden />
            Asistencia normal
          </button>
          <button type="button" className={`${boton} border-alerta/20 bg-alerta-suave text-alerta`}>
            <X className="size-5 shrink-0" aria-hidden />
            Faltó
          </button>
        </div>
      </div>
    </section>
  );
}