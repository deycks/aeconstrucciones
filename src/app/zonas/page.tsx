import type { Metadata } from "next";
import Link from "next/link";
import { zonas } from "@/lib/datos";
import { Contenedor } from "@/components/comunes";

export const metadata: Metadata = {
  title: "Zonas de servicio en CDMX y Estado de México",
  description:
    "Remodelación de bodegas y naves en Azcapotzalco, Vallejo, GAM, Iztapalapa, Iztacalco, Venustiano Carranza, Tlalnepantla, Cuautitlán Izcalli, Naucalpan, Ecatepec, Tultitlán, Tultepec y Teoloyucan.",
  alternates: { canonical: "/zonas" },
};

export default function Zonas() {
  return (
    <>
      <section className="bg-carbon py-12 text-white sm:py-16">
        <Contenedor>
          <h1 className="text-4xl font-bold uppercase sm:text-5xl">Zonas de servicio</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80">
            Atendemos bodegas y naves en CDMX y en el norte del Estado de México.
          </p>
        </Contenedor>
      </section>
      <Contenedor className="grid gap-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {zonas.map((z) => (
          <Link
            key={z.slug}
            href={`/zonas/${z.slug}`}
            className="rounded-lg border border-linea bg-white p-6 transition-transform duration-150 ease-out active:scale-[0.99]"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-acento">{z.tipo}</p>
            <h2 className="mt-1 text-2xl font-bold">{z.nombre}</h2>
            <p className="mt-2 text-acero">{z.gancho}</p>
          </Link>
        ))}
      </Contenedor>
    </>
  );
}
