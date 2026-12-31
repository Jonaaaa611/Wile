"use client";

import { useState } from "react";

const campo = "mt-1 min-h-12 w-full rounded-xl border border-principal/40 bg-superficie px-3 font-normal";

export function LoginForm() {
  const [verClave, setVerClave] = useState(false);
  const [mensaje, setMensaje] = useState("");

  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault(); // evita que se recargue la página
        const datos = Object.fromEntries(new FormData(e.currentTarget));
        const res = await fetch("/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ correo: datos.usuario, clave: datos.clave }),
        }).catch(() => null);
        if (res?.ok) window.location.href = "/";
        else setMensaje(res?.status === 401 ? "Correo o contraseña incorrectos." : "No se pudo conectar.");
      }}
    >
      <label className="block font-bold">
        Usuario o correo
        <input name="usuario" autoComplete="username" required className={campo} />
      </label>

      <div>
        <label htmlFor="clave" className="block font-bold">Contraseña</label>
        <div className="flex gap-2">
          <input
            id="clave"
            name="clave"
            type={verClave ? "text" : "password"}
            autoComplete="current-password"
            required
            className={`${campo} min-w-0 flex-1`}
          />
          <button type="button" onClick={() => setVerClave(!verClave)} className="mt-1 w-24 rounded-xl border border-principal font-bold">
            {verClave ? "Ocultar" : "Mostrar"}
          </button>
        </div>
      </div>

      <p role="alert" className="font-bold text-alerta">{mensaje}</p>

      <button type="submit" className="min-h-14 w-full rounded-xl bg-principal text-lg font-bold text-white">
        Iniciar sesión
      </button>

      <button type="button" onClick={() => setMensaje("Recuperar contraseña: próximamente.")} className="min-h-12 w-full font-bold underline">
        Olvidé mi contraseña
      </button>
    </form>
  );
}