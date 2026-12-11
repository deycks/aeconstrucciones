import Link from "next/link";
import { sitio, servicios, zonas } from "@/lib/datos";
import { Contenedor, Dato } from "./comunes";

export function PieSitio() {
  return (
    <footer className="mt-auto bg-carbon text-white/75">
      <Contenedor className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-bold uppercase text-white">
            {sitio.nombre}
          </p>
          <p className="mt-3 text-sm leading-relaxed">{sitio.eslogan}.</p>
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              Tel: <Dato>{sitio.telefono}</Dato>
            </li>
            <li>
              Correo: <Dato>{sitio.correo}</Dato>
            </li>
            <li>
              Horario: <Dato>{sitio.horario}</Dato>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 font-semibold text-white">Servicios</p>
          <ul className="space-y-2 text-sm">
            {servicios.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className="hover:text-white">
                  {s.corto}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="sm:col-span-2">
          <p className="mb-3 font-semibold text-white">Zonas de servicio</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {zonas.map((z) => (
              <li key={z.slug}>
                <Link href={`/zonas/${z.slug}`} className="hover:text-white">
                  {z.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Contenedor>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {sitio.nombre}. Cada proyecto se cotiza en
        sitio. Los rangos publicados son solo de referencia.
      </div>
    </footer>
  );
}
