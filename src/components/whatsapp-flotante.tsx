import { waGenerico } from "@/lib/datos";
import { IconoWhatsApp } from "./iconos";

/** Botón flotante de WhatsApp: aparece en todas las páginas desde el layout */
export function WhatsAppFlotante() {
  return (
    <a
      href={waGenerico}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotizar por WhatsApp"
      className="btn btn-wa fixed bottom-4 right-4 z-50 !min-h-14 gap-2 !rounded-full !px-5 shadow-lg shadow-black/30 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <IconoWhatsApp className="size-7" />
      <span className="hidden sm:inline">Cotiza por WhatsApp</span>
    </a>
  );
}
