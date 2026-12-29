"use client";

import { useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  onSwipe: (presente: boolean) => void;
};

export function SwipeCard({ children, onSwipe }: Props) {
  const inicio = useRef<number | null>(null); // dónde empezó el gesto
  const [x, setX] = useState(0); // cuánto se movió

  const soltar = () => {
    if (Math.abs(x) > 100) onSwipe(x > 0);
    inicio.current = null;
    setX(0);
  };

  return (
    <section
      aria-live="polite"
      className="relative overflow-hidden flex min-h-72 cursor-grab touch-pan-y select-none flex-col items-center justify-center rounded-2xl border border-principal/20 bg-superficie p-6 text-center"
      style={{ transform: `translateX(${x}px) rotate(${x / 20}deg)` }}
      onPointerDown={(e) => {
        inicio.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (inicio.current !== null) setX(e.clientX - inicio.current);
      }}
      onPointerUp={soltar}
      onPointerCancel={() => {
        inicio.current = null;
        setX(0);
      }}
    >
    {children}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 flex items-start justify-center pt-6 text-3xl font-bold text-white ${
          x > 0 ? "bg-green-700" : "bg-red-600"
        }`}
        style={{ opacity: Math.min(Math.abs(x) / 120, 0.85) }}
      >
        {x > 0 ? "PRESENTE" : "AUSENTE"}
      </div>
    </section>
  );
}