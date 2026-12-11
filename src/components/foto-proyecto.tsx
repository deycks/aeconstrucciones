import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

/**
 * Muestra la foto de /public/images/proyectos/<archivo> si existe.
 * Si todavía no se ha subido, muestra un recuadro marcado como pendiente.
 */
export function FotoProyecto({
  archivo,
  alt,
  titulo,
}: {
  archivo: string;
  alt: string;
  titulo: string;
}) {
  const existe = existsSync(join(process.cwd(), "public", "images", "proyectos", archivo));
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-concreto-2">
      {existe ? (
        <Image
          src={`/images/proyectos/${archivo}`}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      ) : (
        <div className="patron flex h-full flex-col items-center justify-center bg-acero p-4 text-center text-white/90">
          <span className="pendiente">[PENDIENTE: foto]</span>
          <span className="mt-2 text-sm">{titulo}</span>
          <span className="mt-1 text-xs text-white/60">/images/proyectos/{archivo}</span>
        </div>
      )}
    </div>
  );
}
