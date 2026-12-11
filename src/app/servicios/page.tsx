import type { Metadata } from "next";
import Link from "next/link";
import { servicios } from "@/lib/datos";
import { Contenedor } from "@/components/comunes";

export const metadata: Metadata = {
  title: "Servicios de remodelación para bodegas y naves",
  description:
    "Pisos epóxicos industriales, tablaroca, pintura, albañilería y remodelación integral de bodegas y naves en CDMX y Estado de México.",
  alternates: { canonical: "/servicios" },
};

export default function Servicios() {
  return (
    <>
      <section className="bg-carbon py-12 text-white sm:py-16">
        <Contenedor>
          <h1 className="text-4xl font-bold uppercase sm:text-5xl">Servicios</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80">
            Cinco servicios que se pueden contratar por separado o coordinar en
            una remodelación integral.
          </p>
        </Contenedor>
      </section>
      <Contenedor className="grid gap-5 py-12 md:grid-cols-2">
        {servicios.map((s) => (
          <Link
            key={s.slug}
            href={`/servicios/${s.slug}`}
            className="rounded-lg border border-linea bg-white p-6 transition-transform duration-150 ease-out active:scale-[0.99]"
          >
            <h2 className="text-2xl font-bold">{s.nombre}</h2>
            <p className="mt-2 text-acero">{s.resumen}</p>
            <span className="mt-4 inline-block font-semibold text-acento-oscuro">Ver detalle →</span>
          </Link>
        ))}
      </Contenedor>
    </>
  );
}
