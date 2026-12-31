import { Suspense } from "react";
import { ClassList, type Clase } from "@/components/teacher/ClassList";
import { ClassSelector, type Curso } from "@/components/teacher/ClassSelector";
import { Schedule } from "@/components/teacher/Schedule";
import { TeacherHeader } from "@/components/teacher/TeacherHeader";

// Datos de ejemplo: después van a venir del backend
const clasesDeEjemplo: Clase[] = [
  { numero: 1, fecha: "23/05/2027", estado: "aTiempo" },
  { numero: 2, fecha: "30/05/2027", estado: "pendiente" },
  { numero: 3, fecha: "06/06/2027", estado: "pendiente" },
];

import { headers } from "next/headers";
import { redirect } from "next/navigation";

async function traerCursos(): Promise<Curso[] | null> {
  const cookie = (await headers()).get("cookie") ?? "";
  const res = await fetch("http://127.0.0.1:8000/clases", { headers: { cookie }, cache: "no-store" }).catch(() => null);
  if (res?.status === 401) redirect("/login");
  return res?.ok ? res.json() : null;
}

// Solo esta parte espera a la API
async function MisCursos() {
  const cursos = await traerCursos();

  if (cursos === null) return <p role="alert">No se pudieron cargar las clases.</p>;
  if (cursos.length === 0) return <p>No tenés clases asignadas.</p>;
  return <ClassSelector cursos={cursos} />;
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md space-y-5 p-4">
      <TeacherHeader nombre="Profesor" />

      <Suspense fallback={<p role="status">Cargando clases...</p>}>
        <MisCursos />
      </Suspense>

      <ClassList clases={clasesDeEjemplo} />
      <Schedule clases={clasesDeEjemplo} />
    </main>
  );
}