import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { zonas, servicios, baseUrl, sitio } from "@/lib/datos";
import { BloqueCotizar } from "@/components/bloque-cotizar";
import { Contenedor, JsonLd } from "@/components/comunes";
import { IconoCheck } from "@/components/iconos";

export function generateStaticParams() {
  return zonas.map((z) => ({ slug: z.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/zonas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const z = zonas.find((x) => x.slug === slug);
  if (!z) return {};
  return {
    title: `Remodelación de bodegas y naves en ${z.nombre}`,
    description: `Pisos epóxicos, tablaroca, pintura y remodelación integral de bodegas y naves en ${z.nombre}. ${z.gancho}`,
    alternates: { canonical: `/zonas/${z.slug}` },
  };
}

export default async function ZonaPagina({ params }: PageProps<"/zonas/[slug]">) {
  const { slug } = await params;
  const z = zonas.find((x) => x.slug === slug);
  if (!z) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Remodelación de bodegas y naves en ${z.nombre}`,
    serviceType: servicios.map((s) => s.nombre),
    url: `${baseUrl}/zonas/${z.slug}`,
    provider: { "@type": "HomeAndConstructionBusiness", name: sitio.nombre, url: baseUrl },
    areaServed: { "@type": "Place", name: z.nombre },
  };

  const otras = zonas.filter((x) => x.slug !== z.slug);

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="patron bg-carbon py-12 text-white sm:py-16">
        <Contenedor>
          <p className="text-sm text-white/60">
            <Link href="/zonas" className="underline underline-offset-4">Zonas</Link> · {z.tipo}
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-bold uppercase sm:text-5xl">
            Remodelación de bodegas y naves en {z.nombre}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80">{z.gancho}</p>
          <Link href="/cotizar" className="btn btn-primario mt-6">Cotizar en {z.nombre}</Link>
        </Contenedor>
      </section>

      <Contenedor className="grid gap-10 py-12 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-10">
          <div className="space-y-4 text-lg leading-relaxed">
            <p>{z.intro}</p>
            <p>{z.perfil}</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Retos comunes de obra en {z.nombre}</h2>
            <ul className="mt-4 space-y-2">
              {z.retos.map((r) => (
                <li key={r} className="flex gap-3"><IconoCheck className="mt-1 size-5 shrink-0 text-acento" />{r}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Colonias y corredores de referencia</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {z.corredores.map((c) => (
                <li key={c} className="rounded-full border border-linea bg-white px-4 py-1.5 text-sm">{c}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Servicios que realizamos en {z.nombre}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {servicios.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicios/${s.slug}`} className="block rounded-lg border border-linea bg-white p-4 font-semibold">
                    {s.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold">También atendemos</h2>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {otras.map((o) => (
                <li key={o.slug}><Link href={`/zonas/${o.slug}`} className="text-acento-oscuro underline underline-offset-4">{o.nombre}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="h-fit rounded-lg border border-linea bg-white p-5 lg:sticky lg:top-24">
          <h2 className="mb-4 text-xl font-bold">Cotiza en {z.nombre}</h2>
          <BloqueCotizar municipio={z.nombre} />
        </aside>
      </Contenedor>
    </>
  );
}
