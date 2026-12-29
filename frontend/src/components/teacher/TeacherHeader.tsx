import { Menu, User } from "lucide-react";

export function TeacherHeader({ nombre }: { nombre: string }) {
  return (
    <header className="flex items-center gap-4">
      <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-verde-suave">
        <User className="size-8 text-principal" aria-hidden />
      </div>

      <div className="flex-1 border-l-2 border-principal pl-4">
        <h1 className="text-xl font-bold">Buenas tardes, {nombre}</h1>
        <p className="text-texto-suave">Wile gestion academica</p>
      </div>

      <button
        type="button"
        aria-label="Abrir menú"
        className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-principal/20 bg-superficie shadow-sm"
      >
        <Menu className="size-8 text-principal" aria-hidden />
      </button>
    </header>
  );
}