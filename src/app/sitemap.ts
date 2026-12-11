import type { MetadataRoute } from "next";
import { baseUrl, servicios, zonas } from "@/lib/datos";

export default function sitemap(): MetadataRoute.Sitemap {
  const fijas = ["", "/cotizar", "/servicios", "/zonas", "/proyectos", "/nosotros"];
  return [
    ...fijas.map((r) => ({ url: `${baseUrl}${r}`, priority: r === "" ? 1 : 0.8 })),
    ...servicios.map((s) => ({ url: `${baseUrl}/servicios/${s.slug}`, priority: 0.7 })),
    ...zonas.map((z) => ({ url: `${baseUrl}/zonas/${z.slug}`, priority: 0.7 })),
  ];
}
