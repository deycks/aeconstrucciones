"use client";

import { useState } from "react";
import { IconoWhatsApp } from "./iconos";

type Props = {
  whatsapp: string; // número en formato internacional sin "+"
  servicios: string[];
  municipioInicial?: string;
  servicioInicial?: string;
};

const tiposInmueble = ["Bodega", "Nave industrial", "Local", "Casa"];

/**
 * Formulario corto de cotización. No usa servidor: valida los datos y abre
 * WhatsApp con el mensaje ya armado, de modo que el lead llega completo.
 */
export function FormularioCotizacion({
  whatsapp,
  servicios,
  municipioInicial = "",
  servicioInicial = "",
}: Props) {
  const [errores, setErrores] = useState<Record<string, string>>({});

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();

    const nuevos: Record<string, string> = {};
    if (v("nombre").length < 2) nuevos.nombre = "Escribe tu nombre.";
    if (v("telefono").replace(/\D/g, "").length < 10)
      nuevos.telefono = "Escribe un teléfono de 10 dígitos.";
    if (!v("municipio")) nuevos.municipio = "Indica municipio o colonia.";
    setErrores(nuevos);
    if (Object.keys(nuevos).length) return;

    const mensaje = [
      "Hola, quiero una cotización:",
      `• Nombre: ${v("nombre")}`,
      `• Teléfono/WhatsApp: ${v("telefono")}`,
      `• Tipo de inmueble: ${v("tipo")}`,
      `• Superficie aprox.: ${v("m2") || "No sé aún"} m²`,
      `• Municipio o colonia: ${v("municipio")}`,
      `• Servicio: ${v("servicio")}`,
      `• Fecha deseada: ${v("fecha") || "Sin fecha definida"}`,
    ].join("\n");

    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const campo =
    "mt-1 block w-full min-h-12 rounded-md border border-linea bg-white px-3 text-base text-carbon placeholder:text-acero/60";
  // text-base (16px) evita el zoom automático de iOS al enfocar un campo

  return (
    <form onSubmit={enviar} noValidate className="grid gap-4 sm:grid-cols-2">
      <label className="block text-sm font-semibold">
        Nombre
        <input name="nombre" autoComplete="name" className={campo} />
        {errores.nombre && <Error texto={errores.nombre} />}
      </label>

      <label className="block text-sm font-semibold">
        Teléfono / WhatsApp
        <input
          name="telefono"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="55 1234 5678"
          className={campo}
        />
        {errores.telefono && <Error texto={errores.telefono} />}
      </label>

      <label className="block text-sm font-semibold">
        Tipo de inmueble
        <select name="tipo" className={campo} defaultValue="Bodega">
          {tiposInmueble.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-semibold">
        Metros cuadrados aproximados
        <input
          name="m2"
          type="number"
          inputMode="numeric"
          min={1}
          placeholder="Ej. 800"
          className={campo}
        />
      </label>

      <label className="block text-sm font-semibold">
        Municipio o colonia
        <input
          name="municipio"
          defaultValue={municipioInicial}
          placeholder="Ej. Vallejo, Tlalnepantla"
          className={campo}
        />
        {errores.municipio && <Error texto={errores.municipio} />}
      </label>

      <label className="block text-sm font-semibold">
        Servicio requerido
        <select name="servicio" className={campo} defaultValue={servicioInicial || servicios[0]}>
          {servicios.map((s) => (
            <option key={s}>{s}</option>
          ))}
          <option>No estoy seguro</option>
        </select>
      </label>

      <label className="block text-sm font-semibold sm:col-span-2">
        Fecha deseada de inicio
        <input name="fecha" type="date" className={campo} />
      </label>

      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-wa w-full sm:w-auto">
          <IconoWhatsApp className="size-6" />
          Enviar cotización por WhatsApp
        </button>
        <p className="mt-3 text-sm text-acero">
          Se abrirá WhatsApp con tus datos ya escritos. Solo presiona enviar.
        </p>
      </div>
    </form>
  );
}

function Error({ texto }: { texto: string }) {
  return (
    <span role="alert" className="mt-1 block text-sm font-medium text-red-700">
      {texto}
    </span>
  );
}
