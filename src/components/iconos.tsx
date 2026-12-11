// Iconos SVG en línea (sin librerías extra para mantener la carga ligera)
type P = { className?: string };
const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const IconoWhatsApp = ({ className }: P) => (
  <svg {...base} fill="currentColor" stroke="none" className={className}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.5 5 5.2-1.4A9.9 9.9 0 1 0 12.04 2Zm5.8 14c-.25.7-1.4 1.3-1.95 1.35-.5.05-1.1.07-1.8-.12-.4-.13-.95-.3-1.6-.6-2.8-1.2-4.6-4-4.75-4.2-.13-.2-1.1-1.5-1.1-2.8 0-1.35.7-2 .95-2.3.25-.27.55-.33.75-.33h.5c.17 0 .4-.05.6.45.25.55.8 1.9.88 2.05.07.13.1.3 0 .5-.1.2-.15.3-.3.5l-.45.5c-.15.15-.3.3-.13.6.17.3.75 1.25 1.6 2 1.1.98 2 1.3 2.3 1.43.3.15.45.12.62-.07.2-.2.75-.87.95-1.17.2-.3.4-.25.65-.15.27.1 1.7.8 2 .95.3.15.5.22.57.35.07.1.07.7-.18 1.4Z" />
  </svg>
);
export const IconoFlecha = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const IconoMenu = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const IconoCerrar = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const IconoCheck = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="m5 12 5 5 9-10" />
  </svg>
);
export const IconoPin = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const IconoReloj = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const IconoEscudo = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
export const IconoLlave = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M14.5 6.5a4 4 0 1 1-5.2 5.2L3 18v3h3l1-1v-2h2v-2h2l1.3-1.3" />
  </svg>
);
export const IconoTelefono = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);
