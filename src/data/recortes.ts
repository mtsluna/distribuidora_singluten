import indice from './recortes.json';

export interface Recorte {
  src: string;
  ancho: number;
  alto: number;
}

const recortes = indice as Record<string, { id: string | null; ancho: number; alto: number }>;

/**
 * Foto sin fondo del producto que representa a la categoría, o null si no se
 * generó. Se regeneran con: node scripts/generar-recortes.mjs
 */
export function recorteDe(slug: string): Recorte | null {
  const r = recortes[slug];
  return r ? { src: `/images/gondola/${slug}.webp`, ancho: r.ancho, alto: r.alto } : null;
}
