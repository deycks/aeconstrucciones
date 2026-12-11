import type { Metadata } from "next";
import { BloqueCotizar } from "@/components/bloque-cotizar";
import { Contenedor, Dato } from "@/components/comunes";
import { sitio, waGenerico } from "@/lib/datos";

export const metadata: Metadata = {
  title: "Cotizar remodelación de bodega o nave",
  description:
    "Pide tu cotización para pisos epóxicos, tablaroca, pintura o remodelación de bodega en CDMX y Estado de México. Visita técnica en sitio.",
  alternates: { canonical: "/cotizar" },
};

export default function Cotizar() {
  return (
    <>
      <section className="bg-carbon py-12 text-white sm:py-16">
        <Contenedor>
          <h1 className="max-w-3xl text-4xl font-bold uppercase sm:text-5xl">
            Pide tu cotización
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80">
            Llena estos datos y te respondemos por WhatsApp para agendar la
            visita técnica. Cada proyecto se cotiza en sitio.
          </p>
        </Contenedor>
      </section>

      <Contenedor className="grid gap-10 py-12 lg:grid-cols-[1fr_20rem]">
        <div className="rounded-lg border border-linea bg-white p-5 sm:p-8">
          <BloqueCotizar />
        </div>

        <aside className="space-y-6">
          <div>
            <h2 className="text-xl font-bold">Qué pasa después</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-acero">
              <li>Recibimos tus datos por WhatsApp.</li>
              <li>Te contactamos para confirmar detalles.</li>
              <li>Agendamos una visita técnica.</li>
              <li>Recibes cotización y programa de obra.</li>
            </ol>
          </div>
          <div>
            <h2 className="text-xl font-bold">Otras formas de contacto</h2>
            <ul className="mt-3 space-y-1 text-acero">
              <li>Tel: <Dato>{sitio.telefono}</Dato></li>
              <li>Correo: <Dato>{sitio.correo}</Dato></li>
              <li>Horario: <Dato>{sitio.horario}</Dato></li>
            </ul>
            <a href={waGenerico} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold text-acento-oscuro underline underline-offset-4">
              Prefiero escribir directo por WhatsApp
            </a>
          </div>
        </aside>
      </Contenedor>
    </>
  );
}
