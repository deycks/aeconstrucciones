# Sitio web: remodelación de bodegas y naves industriales (CDMX y Edomex)

Sitio estático hecho con Next.js, Tailwind CSS v4 y TypeScript. Todas las páginas se generan al compilar. Las cotizaciones se envían por WhatsApp.

## Cómo editar sin programar

Todo el contenido está en archivos de la carpeta `src/data/`. Se pueden editar desde la página de GitHub (botón del lápiz); al guardar, Vercel publica el cambio solo.

| Qué quieres cambiar | Archivo |
|---|---|
| Nombre comercial, teléfono, WhatsApp, correo, horario, años de experiencia, número de proyectos, URL del sitio | `src/data/sitio.json` |
| Servicios (textos, qué incluye, preguntas frecuentes) | `src/data/servicios.json` |
| Textos de cada zona | `src/data/zonas.json` |
| Casos de estudio, testimonios y galería | `src/data/proyectos.json` |
| Rangos de referencia y paquetes cerrados (con precio) | `src/data/precios.json` |

**Reglas al editar:**
- Respeta las comillas `"` y las comas. Si algo falla, Vercel lo avisa y no publica.
- Todo texto que dice `[PENDIENTE: ...]` aparece resaltado en amarillo en el sitio. Reemplázalo por el dato real.
- El WhatsApp va con código de país y sin signos: `5215512345678`.

## Fotos de obras
Sube las fotos a `public/images/proyectos/` con los nombres de `src/data/proyectos.json` (`proyecto-01.jpg`, etc.). Mientras no existan, el sitio muestra un recuadro pendiente.

## Colores y logo
Los colores están al inicio de `src/app/globals.css` (`--color-acento`, `--color-carbon`). El nombre se muestra como texto en el encabezado; para usar logo, cambia `src/components/encabezado-sitio.tsx`.

## Antes de publicar
1. Reemplazar todos los `[PENDIENTE: ...]`.
2. Poner el dominio real en `src/data/sitio.json` (`url`) o en la variable `NEXT_PUBLIC_SITE_URL` de Vercel.
3. Confirmar las colonias y corredores de `zonas.json` (están como referencia).
4. No publicar cifras, testimonios ni clientes que no estén confirmados.

## Desarrollo local
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # compilación de producción
npm run lint
```

## Despliegue
Conecta el repositorio de GitHub a Vercel (Import Project). No requiere variables obligatorias.

## Estructura
- `src/app/`: páginas (inicio, `cotizar`, `servicios/[slug]`, `zonas/[slug]`, `proyectos`, `nosotros`), `sitemap.ts` y `robots.ts`.
- `src/components/`: encabezado, pie, botón flotante de WhatsApp y formulario.
- `src/lib/datos.ts`: acceso a los datos y enlaces de WhatsApp.
- Datos estructurados (LocalBusiness y Service) se generan desde `src/data/`.
