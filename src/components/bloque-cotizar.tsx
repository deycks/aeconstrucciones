import { sitio, servicios } from "@/lib/datos";
import { FormularioCotizacion } from "./formulario-cotizacion";

/** Formulario listo para insertar en cualquier página (inicio, zonas, servicios) */
export function BloqueCotizar({
  municipio,
  servicio,
}: {
  municipio?: string;
  servicio?: string;
}) {
  return (
    <FormularioCotizacion
      whatsapp={sitio.whatsapp}
      servicios={servicios.map((s) => s.nombre)}
      municipioInicial={municipio}
      servicioInicial={servicio}
    />
  );
}
