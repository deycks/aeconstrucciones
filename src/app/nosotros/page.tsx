import type { Metadata } from "next";
import Link from "next/link";
import { sitio } from "@/lib/datos";
import { Contenedor, Dato } from "@/components/comunes";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce cómo trabajamos: remodelación de bodegas y naves industriales en CDMX y Estado de México, con programa de obra, un responsable en sitio y referencias verificables.",
  alternates: { canonical: "/nosotros" },
};

const principios = [
  { t: "Obra sin interrumpir tu operación", d: "Planeamos por zonas y horarios acordados con tu equipo." },
  { t: "Alcance y tiempos por escrito", d: "La cotización incluye qué se hace, cómo y cuándo." },
  { t: "Un responsable en sitio", d: "Una sola persona coordina oficios y atiende tus dudas." },
  { t: "Referencias que puedes verificar", d: "Compartimos contactos de clientes que lo autoricen." },
];

export default function Nosotros() {
  return (
    <>
      <section className="bg-carbon py-12 text-white sm:py-16">
        <Contenedor>
          <h1 className="text-4xl font-bold uppercase sm:text-5xl">Nosotros</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80">
            Trabajamos con dueños y responsables de operaciones de bodegas y naves de CDMX y el Estado de México.
          </p>
        </Contenedor>
      </section>

      <Contenedor className="grid gap-10 py-12 lg:grid-cols-2">
        <div className="space-y-4 text-lg leading-relaxed">
          <p>
            Somos una empresa dedicada a la remodelación de bodegas y naves
            industriales. La mayoría de nuestros clientes llegan por
            recomendación de otros clientes, y por eso cuidamos el
            cumplimiento de fechas y el trato directo.
          </p>
          <p>
            <span className="pendiente">[PENDIENTE: historia breve de la empresa y del equipo]</span>
          </p>
          <ul className="space-y-1">
            <li>Años de experiencia: <Dato>{sitio.anosExperiencia}</Dato></li>
            <li>Proyectos realizados: <Dato>{sitio.proyectosRealizados}</Dato></li>
          </ul>
          <Link href="/cotizar" className="btn btn-primario mt-2">Pedir cotización</Link>
        </div>

        <div className="grid gap-4">
          {principios.map((p) => (
            <div key={p.t} className="rounded-lg border border-linea bg-white p-5">
              <h2 className="text-xl font-bold">{p.t}</h2>
              <p className="mt-1 text-acero">{p.d}</p>
            </div>
          ))}
        </div>
      </Contenedor>

      <section className="bg-concreto py-12">
        <Contenedor>
          <h2 className="text-2xl font-bold">Lo que dicen nuestros clientes</h2>
          <p className="mt-3 max-w-2xl text-acero">
            <span className="pendiente">[PENDIENTE: testimonios reales, con autorización de cada cliente]</span>
          </p>
        </Contenedor>
      </section>
    </>
  );
}
