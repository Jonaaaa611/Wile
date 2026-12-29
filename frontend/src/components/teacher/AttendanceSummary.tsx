import { ChartNoAxesColumn, CircleCheck, CircleX, Users } from "lucide-react";

type Props = {
  presentes: number;
  ausentes: number;
};

export function AttendanceSummary({ presentes, ausentes }: Props) {
  const datos = [
    { texto: "Alumnos", valor: presentes + ausentes, Icono: Users, color: "text-principal" },
    { texto: "Presentes", valor: presentes, Icono: CircleCheck, color: "text-secundario" },
    { texto: "Ausentes", valor: ausentes, Icono: CircleX, color: "text-alerta" },
  ];

  return (
    <section className="rounded-2xl border border-principal/10 bg-superficie p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-bold">
          <ChartNoAxesColumn className="size-6 text-principal" aria-hidden />
          Resumen de asistencias
        </h2>
        <span className="text-sm text-texto-suave">Última clase</span>
      </div>

      <div className="mt-3 grid grid-cols-3 divide-x divide-principal/15">
        {datos.map(({ texto, valor, Icono, color }) => (
          <div key={texto} className="flex items-center justify-center gap-2">
            <Icono className={`size-8 ${color}`} aria-hidden />
            <p>
              <span className="block text-2xl font-bold">{valor}</span>
              <span className="block text-sm text-texto-suave">{texto}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}