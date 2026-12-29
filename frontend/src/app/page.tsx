
import { ClassList, type Clase } from "@/components/teacher/ClassList";
import { ClassSelector } from "@/components/teacher/ClassSelector";
import { Schedule } from "@/components/teacher/Schedule";
import { TeacherHeader } from "@/components/teacher/TeacherHeader";

// Datos de ejemplo: después van a venir del backend
const clasesDeEjemplo: Clase[] = [
  { numero: 1, fecha: "23/05/2027", estado: "aTiempo" },
  { numero: 2, fecha: "30/05/2027", estado: "pendiente" },
  { numero: 3, fecha: "06/06/2027", estado: "pendiente" },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md space-y-5 p-4">
      <TeacherHeader nombre="Profesor" />
      <ClassSelector />
      <ClassList clases={clasesDeEjemplo} />
      <Schedule clases={clasesDeEjemplo} />
    </main>
  );
}