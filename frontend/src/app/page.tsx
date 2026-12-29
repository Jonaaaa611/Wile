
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
async function traerCursos(): Promise<Curso[] | null> {
  try {
    const respuesta = await fetch("http://127.0.0.1:8000/clases", { cache: "no-store" });
    return respuesta.ok ? await respuesta.json() : null;
  } catch {
    return null; // la API está apagada
  }
}
export default async function Home() {
  const cursos = await traerCursos();

  return (
    <main className="mx-auto w-full max-w-md space-y-5 p-4">
      <TeacherHeader nombre="Profesor" />

      {cursos === null ? (
        <p role="alert">No se pudieron cargar las clases.</p>
      ) : cursos.length === 0 ? (
        <p>No tenés clases asignadas.</p>
      ) : (
        <ClassSelector cursos={cursos} />
      )}

      <ClassList clases={clasesDeEjemplo} />
      <Schedule clases={clasesDeEjemplo} />
    </main>
  );
}