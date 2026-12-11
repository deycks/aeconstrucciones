import Link from "next/link";
import { esPendiente } from "@/lib/datos";
import { IconoFlecha } from "./iconos";

/** Muestra el texto; si es un dato pendiente lo resalta en amarillo */
export function Dato({ children }: { children: string }) {
  return esPendiente(children) ? (
    <span className="pendiente">{children}</span>
  ) : (
    <>{children}</>
  );
}

/** JSON-LD seguro: escapa "<" para evitar inyección en el <script> */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function Encabezado({
  etiqueta,
  titulo,
  texto,
  oscuro = false,
}: {
  etiqueta?: string;
  titulo: string;
  texto?: string;
  oscuro?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      {etiqueta && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-acento">
          {etiqueta}
        </p>
      )}
      <h2
        className={`text-3xl font-bold leading-tight sm:text-4xl ${oscuro ? "text-white" : ""}`}
      >
        {titulo}
      </h2>
      {texto && (
        <p className={`mt-3 text-lg ${oscuro ? "text-white/75" : "text-acero"}`}>
          {texto}
        </p>
      )}
    </div>
  );
}

export function EnlaceFlecha({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 font-semibold text-acento-oscuro"
    >
      {children}
      <IconoFlecha className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-1" />
    </Link>
  );
}

/** Contenedor estándar de ancho y márgenes laterales */
export function Contenedor({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}
