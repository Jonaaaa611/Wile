"use client";

import { Trash2 } from "lucide-react";
import { useRef } from "react";

export function CancelClass({ materia }: { materia: string }) {
  const dialogo = useRef<HTMLDialogElement>(null);

  return (
    <div className="flex justify-end">
      <button
        type="button"
        onClick={() => dialogo.current?.showModal()}
        className="flex min-h-12 items-center gap-2 rounded-full border border-principal/40 bg-superficie px-5 font-bold text-texto-suave"
      >
        <Trash2 className="size-5" aria-hidden />
        Cancelar clase
      </button>

      <dialog
        ref={dialogo}
        aria-labelledby="titulo-cancelar"
        className="m-auto w-[90%] max-w-sm rounded-2xl p-5 text-texto backdrop:bg-black/50"
      >
        <form
          method="dialog"
          onSubmit={() => alert("Todavía no está conectado: la clase no se canceló.")}
        >
          <h2 id="titulo-cancelar" className="text-lg font-bold">¿Cancelar {materia}?</h2>
          <p className="mt-2 text-sm">
            La clase va a figurar como cancelada y los alumnos van a recibir el aviso.
          </p>

          <label className="mt-4 block text-sm font-bold">
            Motivo
            <textarea
              required
              rows={3}
              className="mt-1 w-full rounded-xl border border-principal/30 p-3 font-normal"
            />
          </label>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => dialogo.current?.close()}
              className="min-h-12 rounded-xl border border-principal/40 font-bold"
            >
              Volver
            </button>
            <button type="submit" className="min-h-12 rounded-xl bg-alerta font-bold text-white">
              Sí, cancelar
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}