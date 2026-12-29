import { ChevronRight, Users } from "lucide-react";
import Link from "next/link";
type Props = {
  claseId: number;
  total: number;
  presentes: number;
  ausentes: number;
  tomada: boolean;
};

export function PendingAttendance({ claseId, total, presentes, ausentes, tomada }: Props) {

  const datos = [
    { texto: "Alumnos", valor: total },
    { texto: "Presentes", valor: presentes },
    { texto: "Ausentes", valor: ausentes },
  ];

  return (
    <section className="rounded-2xl border border-principal/20 bg-superficie p-4">
      <h2 className="text-lg font-bold">Pendiente de pasar lista</h2>

      <dl className="my-3 grid grid-cols-3 divide-x divide-principal/15 text-center">
        {datos.map(({ texto, valor }) => (
          <div key={texto} className="flex flex-col-reverse">
            <dt className="text-sm text-texto-suave">{texto}</dt>
            <dd className="text-2xl font-bold">{valor}</dd>
          </div>
        ))}
      </dl>

    <Link
      href={`/pasar-lista?clase=${claseId}`}
        className="flex min-h-14 w-full items-center justify-between rounded-xl bg-principal px-4 text-lg font-bold text-white"
      >
        <Users className="size-6" aria-hidden />
        Gestionar asistencias
        <ChevronRight className="size-6" aria-hidden />
      </Link>
    </section>
  );
}