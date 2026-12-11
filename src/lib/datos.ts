// Acceso tipado a los datos editables de src/data/*.json
import sitio from "@/data/sitio.json";
import servicios from "@/data/servicios.json";
import zonas from "@/data/zonas.json";
import proyectos from "@/data/proyectos.json";
import precios from "@/data/precios.json";

export { sitio, servicios, zonas, proyectos, precios };

export type Servicio = (typeof servicios)[number];
export type Zona = (typeof zonas)[number];

/** Un dato está pendiente si el texto empieza con [PENDIENTE */
export const esPendiente = (t: string) => t.trim().startsWith("[PENDIENTE");

/** Enlace de WhatsApp con mensaje prellenado */
export function waLink(mensaje: string) {
  return `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const waGenerico = waLink(
  "Hola, quiero cotizar una obra en mi bodega o nave. ¿Me pueden apoyar?",
);

export const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? sitio.url;

export const zonasTexto = zonas.map((z) => z.nombre);
