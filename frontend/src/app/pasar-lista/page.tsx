import { Suspense } from "react";
import { TakeAttendance, type Alumno } from "@/components/teacher/TakeAttendance";

type Props = { searchParams: Promise<{ clase?: string }> };

async function Lista({ searchParams }: Props) {
  const { clase = "1" } = await searchParams;

  let alumnos: Alumno[];
  try {
    const url = `http://127.0.0.1:8000/clases/${encodeURIComponent(clase)}/alumnos`;
    const respuesta = await fetch(url, { cache: "no-store" });
    if (!respuesta.ok) throw new Error();
    alumnos = await respuesta.json();
  } catch {
    return <p role="alert">No se pudo cargar la lista.</p>;
  }

  return <TakeAttendance key={clase} claseId={clase} alumnos={alumnos} />;
}

export default function PasarLista({ searchParams }: Props) {
  return (
    <main className="mx-auto w-full max-w-md overflow-x-hidden p-4">
      <h1 className="mb-4 text-xl font-bold">Pasar lista</h1>
      <Suspense fallback={<p role="status">Cargando alumnos...</p>}>
        <Lista searchParams={searchParams} />
      </Suspense>
    </main>
  );
}