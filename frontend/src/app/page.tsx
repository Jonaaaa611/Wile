import { ClassCard } from "@/components/teacher/ClassCard";
import { TeacherHeader } from "@/components/teacher/TeacherHeader";
import { PendingAttendance } from "@/components/teacher/PendingAttendance";
import { AttendanceSummary } from "@/components/teacher/AttendanceSummary";
import { ClassList, type Clase } from "@/components/teacher/ClassList";


const clasesDeEjemplo: Clase[] = [
  { numero: 1, fecha: "23/05/2027", estado: "aTiempo" },
  { numero: 2, fecha: "30/05/2027", estado: "pendiente" },
  { numero: 3, fecha: "06/06/2027", estado: "pendiente" },
];
export default function Home() {
  return (
    <main className="mx-auto max-w-md p-4">
      <TeacherHeader nombre="Profesor" />
      
      <div className="mt-5">
        <ClassCard materia="Análisis Matemático II" fecha="23 de mayo de 2027" turno="tarde" />
      </div>
      <div className="mt-5">
        <AttendanceSummary presentes={22} ausentes={3} />
      </div>
      <div className="mt-5">
        <PendingAttendance presentes={0} ausentes={0} />
      </div>
      <div className="mt-5">
        <ClassList clases={clasesDeEjemplo} />
      </div>
    </main>
  );
}