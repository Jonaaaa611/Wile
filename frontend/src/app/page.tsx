import { ClassCard } from "@/components/teacher/ClassCard";
import { TeacherHeader } from "@/components/teacher/TeacherHeader";
import { PendingAttendance } from "@/components/teacher/PendingAttendance";
import { AttendanceSummary } from "@/components/teacher/AttendanceSummary";
import { ClassList, type Clase } from "@/components/teacher/ClassList";
import { Schedule } from "@/components/teacher/Schedule";
import { CancelClass } from "@/components/teacher/CancelClass";

const clasesDeEjemplo: Clase[] = [
  { numero: 1, fecha: "23/05/2027", estado: "aTiempo" },
  { numero: 2, fecha: "30/05/2027", estado: "pendiente" },
  { numero: 3, fecha: "06/06/2027", estado: "pendiente" },
];
export default function Home() {
  return (
   <main className="mx-auto w-full max-w-md space-y-5 p-4">
      <TeacherHeader nombre="Profesor" />
      <ClassCard materia="Análisis Matemático II" fecha="23 de mayo de 2027" turno="tarde" />
      <CancelClass materia="Análisis Matemático II" />
      <PendingAttendance total={25} presentes={12} ausentes={4} />
      <ClassList clases={clasesDeEjemplo} />
      <Schedule clases={clasesDeEjemplo} />
    </main>
  );
}