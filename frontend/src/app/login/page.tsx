import { LoginForm } from "@/components/auth/LoginForm";
import Image from "next/image";
export default function Login() {
  return (
    <main className="mx-auto my-auto w-full max-w-sm p-6">
    <div className="mb-8 text-center">
    <h1>
        <Image src="/logo-wile.png" alt="Wile" width={1134} height={867} className="mx-auto h-auto w-56" priority />
    </h1>
        <p className="text-texto-suave">Gestión académica</p>
    </div>
      <LoginForm />
    </main>
  );
}