import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { EncabezadoSitio } from "@/components/encabezado-sitio";
import { PieSitio } from "@/components/pie-sitio";
import { WhatsAppFlotante } from "@/components/whatsapp-flotante";
import { JsonLd } from "@/components/comunes";
import { baseUrl, sitio, zonas, servicios, esPendiente } from "@/lib/datos";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#15181c",
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${sitio.nombre} | Remodelación de bodegas y naves industriales en CDMX`,
    template: `%s | ${sitio.nombre}`,
  },
  description:
    "Pisos epóxicos, tablaroca, pintura, albañilería y remodelación integral de bodegas y naves industriales en CDMX y Estado de México. Cotización en sitio.",
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: sitio.nombre,
  },
  alternates: { canonical: "./" },
};

// Datos estructurados del negocio. Es un negocio de área de servicio:
// no se publica dirección. Teléfono y correo se omiten mientras estén pendientes.
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: sitio.nombre,
  url: baseUrl,
  description: sitio.eslogan,
  areaServed: zonas.map((z) => ({
    "@type": z.tipo.includes("Estado de México") ? "City" : "AdministrativeArea",
    name: z.nombre,
  })),
  makesOffer: servicios.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.nombre },
  })),
  ...(esPendiente(sitio.telefono) ? {} : { telephone: sitio.telefono }),
  ...(esPendiente(sitio.correo) ? {} : { email: sitio.correo }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <EncabezadoSitio />
        <main className="flex-1">{children}</main>
        <PieSitio />
        <WhatsAppFlotante />
        <JsonLd data={localBusiness} />
      </body>
    </html>
  );
}
