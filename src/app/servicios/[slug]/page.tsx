import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicios, zonas, baseUrl, sitio } from "@/lib/datos";
import { BloqueCotizar } from "@/components/bloque-cotizar";
import { Contenedor, JsonLd } from "@/components/comunes";
import { IconoCheck } from "@/components/iconos";

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = servicios.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: `${s.nombre} en CDMX y Edomex`,
    description: `${s.resumen} Cotización en sitio en CDMX y área metropolitana.`,
    alternates: { canonical: `/servicios/${s.slug}` },
  };
}

export default async function ServicioPagina({
  params,
}: PageProps<"/servicios/[slug]">) {
  const { slug } = await params;
  const s = servicios.find((x) => x.slug === slug);
  if (!s) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.nombre,
    description: s.resumen,
    url: `${baseUrl}/servicios/${s.slug}`,
    provider: { "@type": "HomeAndConstructionBusiness", name: sitio.nombre, url: baseUrl },
    areaServed: zonas.map((z) => ({ "@type": "Place", name: z.nombre })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-carbon py-12 text-white sm:py-16">
        <Contenedor>
          <p className="text-sm text-white/60">
            <Link href="/servicios" className="underline underline-offset-4">Servicios</Link>
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-bold uppercase sm:text-5xl">{s.nombre}</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80">{s.resumen}</p>
          <Link href="/cotizar" className="btn btn-primario mt-6">Cotizar este servicio</Link>
        </Contenedor>
      </section>

      <Contenedor className="grid gap-10 py-12 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-10">
          <p className="text-lg leading-relaxed">{s.descripcion}</p>

          <div>
            <h2 className="text-2xl font-bold">Qué incluye</h2>
            <ul className="mt-4 space-y-2">
              {s.incluye.map((i) => (
                <li key={i} className="flex gap-3"><IconoCheck className="mt-1 size-5 shrink-0 text-acento" />{i}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Dónde se aplica</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.aplicaciones.map((a) => (
                <li key={a} className="rounded-full border border-linea bg-white px-4 py-1.5 text-sm">{a}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Preguntas frecuentes</h2>
            <div className="mt-4 divide-y divide-linea rounded-lg border border-linea bg-white">
              {s.faq.map((f) => (
                <details key={f.p} className="group p-4">
                  <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-semibold">
                    {f.p}
                    <span aria-hidden className="text-acento transition-transform duration-150 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 text-acero">{f.r}</p>
                </details>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Zonas donde lo realizamos</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {zonas.map((z) => (
                <li key={z.slug}>
                  <Link href={`/zonas/${z.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-linea bg-white px-4 text-sm">{z.nombre}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="h-fit rounded-lg border border-linea bg-white p-5 lg:sticky lg:top-24">
          <h2 className="mb-4 text-xl font-bold">Cotiza este servicio</h2>
          <BloqueCotizar servicio={s.nombre} />
        </aside>
      </Contenedor>
    </>
  );
}
