import { ChevronRight, CircleCheck, CircleDashed, CircleX, Clock, GraduationCap } from "lucide-react";

const estados = {
  aTiempo: { texto: "A tiempo", Icono: CircleCheck, color: "bg-verde-suave", borde: "border-l-secundario" },
  tarde: { texto: "Llegó tarde", Icono: Clock, color: "bg-amber-100 text-amber-800", borde: "border-l-amber-500" },
  falto: { texto: "Faltó", Icono: CircleX, color: "bg-alerta-suave text-alerta", borde: "border-l-alerta" },
  pendiente: { texto: "Pendiente", Icono: CircleDashed, color: "bg-principal/10", borde: "border-l-principal/40" },
};

export type Clase = {
  numero: number;
  fecha: string;
  estado: keyof typeof estados;
};

export function ClassList({ clases }: { clases: Clase[] }) {
  return (
    <section>
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <GraduationCap className="size-7 text-principal" aria-hidden />
        Mis clases
      </h2>

      <ul className="mt-2 space-y-1">
        {clases.map((clase) => {
          const { texto, Icono, color, borde } = estados[clase.estado];

          return (
            <li
              key={clase.numero}
              className={`flex items-center gap-3 rounded-2xl border-l-8 bg-superficie p-3 shadow-sm ${borde}`}
            >
              <div className="flex-1">
                <p className="font-bold">Clase {clase.numero}</p>
                <p className="text-sm text-texto-suave">{clase.fecha}</p>
              </div>
              <span className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold ${color}`}>
                <Icono className="size-5" aria-hidden />
                {texto}
              </span>
              <ChevronRight className="size-5 text-principal" aria-hidden />
            </li>
          );
        })}
      </ul>
    </section>
  );
}