/** Datos de contacto y enlaces de WhatsApp, en un solo lugar. */
export const TELEFONO = '+5492615080439';
export const TELEFONO_VISIBLE = '+54 9 261 508-0439';

const WHATSAPP = 'https://wa.me/5492615080439';

/** Enlace a WhatsApp, con un mensaje ya escrito si se pasa `mensaje`. */
export function whatsapp(mensaje?: string): string {
  return mensaje ? `${WHATSAPP}?text=${encodeURIComponent(mensaje)}` : WHATSAPP;
}
