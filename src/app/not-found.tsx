import Link from "next/link";
import { Contenedor } from "@/components/comunes";

export default function NoEncontrada() {
  return (
    <Contenedor className="py-24 text-center">
      <h1 className="text-5xl font-bold uppercase">Página no encontrada</h1>
      <p className="mt-3 text-acero">La página que buscas no existe o cambió de lugar.</p>
      <Link href="/" className="btn btn-primario mt-6">Ir al inicio</Link>
    </Contenedor>
  );
}
