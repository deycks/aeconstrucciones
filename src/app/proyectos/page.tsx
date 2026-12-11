import type { Metadata } from "next";
import Link from "next/link";
import { proyectos, precios } from "@/lib/datos";
import { Contenedor, Dato, Encabezado } from "@/components/comunes";
import { FotoProyecto } from "@/components/foto-proyecto";

export const metadata: Metadata = {
  title: "Proyectos, casos de estudio y rangos de referencia",
  description:
    "Obras terminadas en bodegas y naves de CDMX y Estado de México, casos de estudio y rangos de referencia de inversión. Cada proyecto se cotiza en sitio.",
  alternates: { canonical: "/proyectos" },
};

export default function Proyectos() {
  return (
    <>
      <section className="bg-carbon py-12 text-white sm:py-16">
        <Contenedor>
          <h1 className="text-4xl font-bold uppercase sm:text-5xl">Proyectos</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80">
            Obras terminadas, casos de estudio y rangos de referencia.
          </p>
        </Contenedor>
      </section>

      {/* Galería */}
      <section className="py-12">
        <Contenedor>
          <Encabezado titulo="Galería de obras" />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {proyectos.galeria.map((g) => (
              <li key={g.archivo}>
                <FotoProyecto archivo={g.archivo} alt={g.alt} titulo={g.titulo} />
                <p className="mt-2 font-semibold">{g.titulo}</p>
                <p className="text-sm text-acero">{g.servicio}</p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      {/* Casos de estudio */}
      <section className="bg-concreto py-12">
        <Contenedor>
          <Encabezado titulo="Casos de estudio" texto="Datos pendientes de confirmar con cada cliente antes de publicarse." />
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {proyectos.casos.map((c) => (
              <article key={c.id} className="rounded-lg border border-linea bg-white p-6">
                <h3 className="text-xl font-bold"><Dato>{c.titulo}</Dato></h3>
                <p className="text-sm text-acero"><Dato>{c.tipo}</Dato> · <Dato>{c.zona}</Dato></p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div><dt className="font-semibold">Situación inicial</dt><dd><Dato>{c.situacion}</Dato></dd></div>
                  <div><dt className="font-semibold">Qué se hizo</dt><dd><Dato>{c.accion}</Dato></dd></div>
                  <div><dt className="font-semibold">Tiempo de obra</dt><dd><Dato>{c.tiempo}</Dato></dd></div>
                  <div><dt className="font-semibold">Resultado</dt><dd><Dato>{c.resultado}</Dato></dd></div>
                </dl>
                <blockquote className="mt-4 border-l-4 border-acento pl-3">
                  <p><Dato>{c.cita}</Dato></p>
                  <footer className="mt-1 text-sm text-acero"><Dato>{c.autor}</Dato></footer>
                </blockquote>
              </article>
            ))}
          </div>
        </Contenedor>
      </section>

      {/* Rangos de referencia */}
      <section id="precios" className="scroll-mt-20 py-12">
        <Contenedor>
          <Encabezado etiqueta="Rangos de referencia" titulo="¿Cuánto cuesta una remodelación?" texto={precios.aclaracion} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {precios.rangos.map((r) => (
              <div key={r.nombre} className="rounded-lg border border-linea bg-white p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-acento">{r.para}</p>
                <h3 className="mt-1 text-2xl font-bold">{r.nombre}</h3>
                <p className="mt-3 font-display text-3xl font-bold">{r.rango}</p>
                <p className="mt-3 text-acero">{r.detalle}</p>
              </div>
            ))}
          </div>
          <Link href="/cotizar" className="btn btn-primario mt-8">Pedir visita técnica y cotización</Link>
        </Contenedor>
      </section>
    </>
  );
}
