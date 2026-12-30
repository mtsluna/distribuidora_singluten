/**
 * Prepara los logos de las marcas para public/images/marcas/: WebP de 480×320.
 *
 *   node scripts/generar-logos.mjs <carpeta>
 *
 * La carpeta trae un archivo por marca, llamado como su slug en src/data/marcas.ts
 * (smams.png, dona-rosa.webp). A los logos sobre blanco se les quita el margen; los
 * que vienen sobre un color conservan ese fondo hasta el borde.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { marcas } from '../src/data/marcas.ts';

const DESTINO = 'public/images/marcas';
const ANCHO = 480, ALTO = 320, AIRE = 36;

const carpeta = process.argv[2];
if (!carpeta) { console.error('Uso: node scripts/generar-logos.mjs <carpeta>'); process.exit(1); }

fs.mkdirSync(DESTINO, { recursive: true });
for (const archivo of fs.readdirSync(carpeta).sort()) {
  const slug = path.parse(archivo).name;
  if (!marcas.some(m => m.slug === slug)) { console.log(`- ${archivo}: no es una marca con página, se saltea`); continue; }

  const plano = await sharp(path.join(carpeta, archivo)).flatten({ background: '#fff' }).png().toBuffer();
  const { data } = await sharp(plano).extract({ left: 4, top: 4, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
  const [r, g, b] = data;
  const blanco = Math.min(r, g, b) > 240;
  const fondo = blanco ? '#fff' : { r, g, b };

  const recorte = await sharp(plano).trim({ background: fondo, threshold: blanco ? 14 : 45 }).png().toBuffer();
  await sharp(recorte)
    .resize(ANCHO - 2 * AIRE, ALTO - 2 * AIRE, { fit: 'contain', background: fondo })
    .extend({ top: AIRE, bottom: AIRE, left: AIRE, right: AIRE, background: fondo })
    .webp({ quality: 88 })
    .toFile(`${DESTINO}/${slug}.webp`);
}

const faltan = marcas.filter(m => m.logo && !fs.existsSync(`public${m.logo}`)).map(m => m.slug);
console.log(faltan.length ? `Faltan logos: ${faltan.join(', ')}` : 'Todas las marcas tienen su logo.');
