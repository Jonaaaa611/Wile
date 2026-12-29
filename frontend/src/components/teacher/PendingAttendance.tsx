import { ChevronRight, ClipboardCheck, Users, X } from "lucide-react";

type Props = {
  presentes: number;
  ausentes: number;
};

export function PendingAttendance({ presentes, ausentes }: Props) {
  return (
    <section className="rounded-2xl border border-secundario/30 bg-verde-suave/60 p-4">
      <div className="flex items-center gap-3">
        <ClipboardCheck className="size-10 shrink-0 text-secundario" aria-hidden />
        <div>
          <h2 className="text-lg font-bold">Pendiente de pasar lista</h2>
          <p className="text-sm">Registrá la asistencia de esta clase antes de continuar.</p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="flex items-center justify-center gap-3 rounded-xl bg-verde-suave p-3">
          <Users className="size-8" aria-hidden />
          <p className="text-sm font-bold">
            Presentes
            <span className="block text-2xl">{presentes}</span>
          </p>
        </div>
        <div className="flex items-center justify-center gap-3 rounded-xl bg-alerta-suave p-3">
          <X className="size-8 text-alerta" aria-hidden />
          <p className="text-sm font-bold">
            Ausentes
            <span className="block text-2xl">{ausentes}</span>
          </p>
        </div>
      </div>

      <button
        type="button"
        className="mt-3 flex min-h-14 w-full items-center justify-between rounded-2xl bg-secundario px-4 text-lg font-bold text-white"
      >
        <Users className="size-7" aria-hidden />
        Gestionar asistencias
        <ChevronRight className="size-7" aria-hidden />
      </button>
    </section>
  );
}