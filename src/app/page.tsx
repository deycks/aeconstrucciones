import Link from "next/link";
import { servicios, zonas, proyectos, precios, sitio, waGenerico } from "@/lib/datos";
import { Contenedor, Dato, Encabezado, EnlaceFlecha } from "@/components/comunes";
import { IconoWhatsApp, IconoPin, IconoReloj, IconoEscudo, IconoLlave, IconoCheck } from "@/components/iconos";

const pilares = [
  {
    icono: IconoReloj,
    titulo: "Cumplimiento de tiempos",
    texto: "Programa de obra por etapas con fechas claras desde la cotización.",
  },
  {
    icono: IconoLlave,
    titulo: "Sin detener tu operación",
    texto: "Trabajamos por zonas y horarios acordados con tu equipo de operaciones.",
  },
  {
    icono: IconoEscudo,
    titulo: "Capacidad técnica",
    texto: "Un solo responsable para obra civil, pisos, tablaroca y pintura.",
  },
  {
    icono: IconoCheck,
    titulo: "Referencias verificables",
    texto: "Puedes hablar con clientes anteriores que autoricen contacto.",
  },
];

const pasos = [
  { n: "1", t: "Nos cuentas tu proyecto", d: "Por WhatsApp o con el formulario, en menos de un minuto." },
  { n: "2", t: "Visita técnica en sitio", d: "Medimos, revisamos accesos y definimos el alcance contigo." },
  { n: "3", t: "Cotización y programa", d: "Recibes precio, alcance y calendario por etapas." },
  { n: "4", t: "Obra y entrega", d: "Un responsable en sitio y revisión conjunta al terminar." },
];

export default function Inicio() {
  return (
    <>
      {/* HERO: responde qué hacemos, dónde y cómo cotizar */}
      <section className="patron bg-carbon text-white">
        <Contenedor className="py-14 sm:py-20 lg:py-24">
          <p className="aparece mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-acento">
            <IconoPin className="size-4" /> CDMX y área metropolitana
          </p>
          <h1 className="aparece aparece-2 max-w-3xl text-4xl font-bold uppercase leading-[1.05] sm:text-6xl">
            Remodelamos bodegas y naves industriales sin parar tu operación
          </h1>
          <p className="aparece aparece-3 mt-5 max-w-2xl text-lg text-white/80 sm:text-xl">
            Pisos epóxicos, tablaroca, pintura, albañilería y remodelación
            integral en CDMX y Estado de México.
          </p>
          <div className="aparece aparece-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/cotizar" className="btn btn-primario">
              Pedir cotización
            </Link>
            <a href={waGenerico} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <IconoWhatsApp className="size-6" /> Escribir por WhatsApp
            </a>
          </div>
          <p className="mt-6 text-sm text-white/60">
            Cada proyecto se cotiza en sitio, con visita técnica.
          </p>
        </Contenedor>
      </section>

      {/* Datos de confianza: se muestran con aviso hasta confirmarse */}
      <section className="border-b border-linea bg-concreto">
        <Contenedor className="grid gap-4 py-6 sm:grid-cols-3">
          <p>
            <span className="block text-sm text-acero">Años de experiencia</span>
            <span className="font-display text-2xl font-bold"><Dato>{sitio.anosExperiencia}</Dato></span>
          </p>
          <p>
            <span className="block text-sm text-acero">Proyectos realizados</span>
            <span className="font-display text-2xl font-bold"><Dato>{sitio.proyectosRealizados}</Dato></span>
          </p>
          <p>
            <span className="block text-sm text-acero">Zonas de servicio</span>
            <span className="font-display text-2xl font-bold">{zonas.length} zonas prioritarias</span>
          </p>
        </Contenedor>
      </section>

      {/* Pilares para el cliente principal */}
      <section className="py-14 sm:py-20">
        <Contenedor>
          <Encabezado
            etiqueta="Por qué trabajar con nosotros"
            titulo="Lo que más le importa a quien dirige una nave"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pilares.map((p) => (
              <div key={p.titulo} className="rounded-lg border border-linea bg-white p-6">
                <p.icono className="size-8 text-acento" />
                <h3 className="mt-4 text-xl font-bold">{p.titulo}</h3>
                <p className="mt-2 text-acero">{p.texto}</p>
              </div>
            ))}
          </div>
        </Contenedor>
      </section>

      {/* Servicios */}
      <section className="bg-concreto py-14 sm:py-20">
        <Contenedor>
          <Encabezado etiqueta="Servicios" titulo="Todo lo que tu bodega necesita, con un solo responsable" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicios.map((s) => (
              <Link
                key={s.slug}
                href={`/servicios/${s.slug}`}
                className="group rounded-lg border border-linea bg-white p-6 transition-transform duration-150 ease-out active:scale-[0.99] [@media(hover:hover)]:hover:-translate-y-0.5"
              >
                <h3 className="text-2xl font-bold">{s.corto}</h3>
                <p className="mt-2 text-acero">{s.resumen}</p>
                <span className="mt-4 inline-block font-semibold text-acento-oscuro">Ver servicio →</span>
              </Link>
            ))}
          </div>
        </Contenedor>
      </section>

      {/* Proceso */}
      <section className="py-14 sm:py-20">
        <Contenedor>
          <Encabezado etiqueta="Cómo trabajamos" titulo="De tu mensaje a la obra terminada" />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map((p) => (
              <li key={p.n} className="border-t-4 border-acento pt-4">
                <span className="font-display text-4xl font-bold text-acento">{p.n}</span>
                <h3 className="mt-1 text-xl font-bold">{p.t}</h3>
                <p className="mt-1 text-acero">{p.d}</p>
              </li>
            ))}
          </ol>
        </Contenedor>
      </section>

      {/* Casos de estudio (placeholders) */}
      <section className="bg-carbon py-14 text-white sm:py-20">
        <Contenedor>
          <Encabezado oscuro etiqueta="Casos de estudio" titulo="Obras reales, resultados medibles" texto="Aquí se mostrarán casos con situación inicial, trabajo realizado, tiempo de obra, resultado y la opinión del cliente." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {proyectos.casos.map((c) => (
              <article key={c.id} className="rounded-lg bg-carbon-2 p-6">
                <h3 className="text-xl font-bold"><Dato>{c.titulo}</Dato></h3>
                <p className="mt-2 text-sm text-white/70"><Dato>{c.tipo}</Dato></p>
                <p className="mt-3"><Dato>{c.resultado}</Dato></p>
              </article>
            ))}
          </div>
          <div className="mt-8 text-white">
            <Link href="/proyectos" className="font-semibold underline underline-offset-4">Ver proyectos y casos →</Link>
          </div>
        </Contenedor>
      </section>

      {/* Zonas */}
      <section className="py-14 sm:py-20">
        <Contenedor>
          <Encabezado etiqueta="Zonas" titulo="Trabajamos en CDMX y el Estado de México" texto="Elige tu zona para ver cómo trabajamos en ella." />
          <ul className="mt-8 flex flex-wrap gap-3">
            {zonas.map((z) => (
              <li key={z.slug}>
                <Link
                  href={`/zonas/${z.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-linea bg-white px-5 font-medium transition-colors duration-150 [@media(hover:hover)]:hover:border-acento [@media(hover:hover)]:hover:text-acento-oscuro"
                >
                  {z.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      {/* Paquetes cerrados: nivel A, secundario */}
      <section className="bg-concreto py-14 sm:py-16">
        <Contenedor>
          <Encabezado
            etiqueta="Bodegas pequeñas y locales"
            titulo="Paquetes cerrados con alcance definido"
            texto={precios.rangos[0].detalle}
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {precios.paquetes.map((p) => (
              <div key={p.nombre} className="rounded-lg border border-linea bg-white p-6">
                <h3 className="text-xl font-bold">{p.nombre}</h3>
                <ul className="mt-3 space-y-1 text-acero">
                  {p.incluye.map((i) => (
                    <li key={i} className="flex gap-2"><IconoCheck className="mt-1 size-4 shrink-0 text-acento" />{i}</li>
                  ))}
                </ul>
                <p className="mt-4 font-semibold"><Dato>{p.precio}</Dato></p>
              </div>
            ))}
          </div>
          <div className="mt-6"><EnlaceFlecha href="/proyectos#precios">Ver rangos de referencia</EnlaceFlecha></div>
        </Contenedor>
      </section>

      {/* Cierre */}
      <section className="patron bg-acento py-14 text-white sm:py-16">
        <Contenedor className="text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold uppercase sm:text-5xl">
            Cuéntanos de tu nave y agendamos la visita técnica
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/cotizar" className="btn bg-carbon text-white">Pedir cotización</Link>
            <a href={waGenerico} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <IconoWhatsApp className="size-6" /> WhatsApp
            </a>
          </div>
        </Contenedor>
      </section>
    </>
  );
}
