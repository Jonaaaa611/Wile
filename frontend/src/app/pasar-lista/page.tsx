import { TakeAttendance, type Alumno } from "@/components/teacher/TakeAttendance";

// Alumnos inventados: después van a venir del backend
const alumnosDeEjemplo: Alumno[] = [
  { numero: 1, nombre: "Alumno Uno", curso: "4° A" },
  { numero: 2, nombre: "Alumno Dos", curso: "4° A" },
  { numero: 3, nombre: "Alumno Tres", curso: "4° A" },
];

export default function PasarLista() {
  return (
    <main className="mx-auto w-full max-w-md p-4">
      <h1 className="mb-4 text-xl font-bold">Pasar lista</h1>
      <TakeAttendance alumnos={alumnosDeEjemplo} />
    </main>
  );
}