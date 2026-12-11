import Link from "next/link";
import { sitio } from "@/lib/datos";
import { Contenedor } from "./comunes";
import { IconoMenu, IconoCerrar } from "./iconos";

const enlaces = [
  { href: "/servicios", texto: "Servicios" },
  { href: "/zonas", texto: "Zonas" },
  { href: "/proyectos", texto: "Proyectos" },
  { href: "/nosotros", texto: "Nosotros" },
];

export function EncabezadoSitio() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-carbon text-white">
      <Contenedor className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-display text-2xl font-bold uppercase tracking-wide"
        >
          {sitio.nombre}
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="text-sm font-medium text-white/80 hover:text-white"
            >
              {e.texto}
            </Link>
          ))}
          <Link href="/cotizar" className="btn btn-primario !min-h-10 !py-2">
            Cotizar
          </Link>
        </nav>

        {/* Menú móvil sin JavaScript */}
        <details className="group md:hidden">
          <summary
            className="flex size-11 cursor-pointer items-center justify-center rounded"
            aria-label="Abrir menú"
          >
            <IconoMenu className="group-open:hidden" />
            <IconoCerrar className="hidden group-open:block" />
          </summary>
          <nav
            aria-label="Menú móvil"
            className="absolute inset-x-0 top-16 border-t border-white/10 bg-carbon px-4 pb-5 pt-2 shadow-xl"
          >
            {enlaces.map((e) => (
              <Link
                key={e.href}
                href={e.href}
                className="block border-b border-white/10 py-3.5 text-lg font-medium"
              >
                {e.texto}
              </Link>
            ))}
            <Link href="/cotizar" className="btn btn-primario mt-4 w-full">
              Pedir cotización
            </Link>
          </nav>
        </details>
      </Contenedor>
    </header>
  );
}
