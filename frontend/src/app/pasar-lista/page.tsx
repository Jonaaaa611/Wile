import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { TakeAttendance, type Alumno } from "@/components/teacher/TakeAttendance";

type Props = { searchParams: Promise<{ clase?: string }> };

async function Lista({ searchParams }: Props) {
  const { clase = "1" } = await searchParams;

  const cookie = (await headers()).get("cookie") ?? "";
  const url = `http://127.0.0.1:8000/clases/${encodeURIComponent(clase)}/alumnos`;
  const res = await fetch(url, { headers: { cookie }, cache: "no-store" }).catch(() => null);
  if (res?.status === 401) redirect("/login");
  if (!res?.ok) return <p role="alert">No se pudo cargar la lista.</p>;
  const alumnos: Alumno[] = await res.json();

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