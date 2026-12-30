/**
 * Arma las imágenes que se ven al compartir un enlace del sitio (WhatsApp, Facebook, etc.):
 * una para el inicio y una por categoría y por marca con sus tres primeros productos.
 *
 *   node scripts/generar-compartir.mjs            (todas)
 *   node scripts/generar-compartir.mjs galletas   (sólo una; la del inicio es "inicio")
 *   node scripts/generar-compartir.mjs marcas     (todas las marcas; una sola: marcas/smams)
 *
 * Usa el Chrome instalado; si está en otro lugar, pasar la ruta en la variable CHROME.
 * Son JPG de 1200×630 y livianos porque WhatsApp descarta las imágenes pesadas.
 */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { categories } from '../src/data/categories.ts';
import { marcasActivas } from '../src/data/marcas.ts';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const DESTINO = 'public/images/compartir';
const temporal = fs.mkdtempSync(path.join(os.tmpdir(), 'compartir-'));
const datos = (buffer, tipo) => `data:${tipo};base64,${buffer.toString('base64')}`;
const letra = datos(fs.readFileSync('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'), 'font/woff2');
const logo = datos(fs.readFileSync('public/images/logo-chico.webp'), 'image/webp');

const pagina = ({ fondo, arriba, abajo, fotos }) => `<!doctype html><meta charset="utf-8"><style>
  @font-face { font-family: Archivo; src: url(${letra}); font-weight: 100 900; font-stretch: 62% 125%; }
  * { box-sizing: border-box; margin: 0; }
  body { display: flex; flex-direction: column; align-items: center; width: 1200px; height: 630px; padding: 34px 40px 22px; overflow: hidden; background: ${fondo}; }
  h1 { font: 700 112px/1.02 Archivo; font-stretch: 62%; text-align: center; white-space: nowrap; color: #17221d; }
  h1 span { display: flex; align-items: center; justify-content: center; gap: .2em; color: #00694a; }
  h1 img { height: .92em; }
  .fotos { flex: 1; display: flex; align-items: center; justify-content: center; gap: 56px; width: 100%; min-height: 0; margin-top: 18px; }
  .fotos img { max-width: 100%; height: 100%; min-width: 0; object-fit: contain; }
  .tres img { max-width: 330px; }
</style><h1 style="font-size: ${Math.min(112, Math.round(112 * 24 / arriba.length))}px">${arriba}<span>${abajo}<img src="${logo}"></span></h1>
<div class="fotos ${fotos.length > 1 ? 'tres' : ''}">${fotos.map(f => `<img src="${f}">`).join('')}</div>`;

// Las fotos de condimentos traen una franja con el nombre a la izquierda: se recorta, y se
// eligen las que muestran la especia. El resto de las categorías usa sus primeros productos.
const CONDIMENTOS = { franja: 0.235, ids: ['cmhhz9e9v0158tl0c1l3dk9bd', 'cmhhz8ea400ictl0c58ga0hov', 'cmhhz9egp015ctl0cvbcg0uwi'] };
const ESPECIALES = { condimentos: CONDIMENTOS, pergola: CONDIMENTOS };

/** Foto del catálogo sin los márgenes blancos. */
async function foto(producto, franja = 0) {
  const archivo = `public${producto.imagen}`, { width, height } = await sharp(archivo).metadata();
  const left = Math.round(width * franja);
  const sinFranja = await sharp(archivo).flatten({ background: '#fff' }).extract({ left, top: 0, width: width - left, height }).png().toBuffer();
  return sharp(sinFranja).linear(1.02, 0).trim({ background: '#fff', threshold: 12 }).png().toBuffer();
}

/** Tres fotos distintas: hay productos que comparten la misma foto en dos tamaños. */
async function fotosDe(categoria) {
  const { ids, franja } = ESPECIALES[categoria.slug] ?? {};
  const productos = ids ? ids.map(id => categoria.productos.find(p => p.id === id)).filter(Boolean) : categoria.productos;
  const elegidas = [], huellas = [];
  for (const p of productos) {
    const imagen = await foto(p, franja);
    const huella = await sharp(imagen).resize(16, 16, { fit: 'fill' }).removeAlpha().raw().toBuffer();
    if (huellas.some(h => h.reduce((s, v, i) => s + Math.abs(v - huella[i]), 0) / h.length < 4)) continue;
    huellas.push(huella);
    elegidas.push(datos(imagen, 'image/png'));
    if (elegidas.length === 3) break;
  }
  return elegidas;
}

const portadas = [{
  archivo: 'inicio', fondo: '#faf8f0', arriba: 'Distribuidora mayorista', abajo: 'Sin Gluten',
  fotos: async () => [datos(await sharp('public/images/fotos/mayoristas-2x.avif').trim({ threshold: 1 }).png().toBuffer(), 'image/png')],
}, ...categories.map(c => ({
  archivo: c.slug, fondo: '#fff', arriba: c.name.replace('&', '&amp;'), abajo: 'sin gluten al por mayor',
  fotos: () => fotosDe(c),
})), ...marcasActivas.map(m => ({
  archivo: `marcas/${m.slug}`, fondo: '#fff', arriba: m.name, abajo: 'sin gluten al por mayor',
  fotos: () => fotosDe(m),
}))].filter(p => !process.argv[2] || p.archivo === process.argv[2] || p.archivo.startsWith(`${process.argv[2]}/`));

fs.mkdirSync(`${DESTINO}/marcas`, { recursive: true });
const armar = async p => {
  const nombre = p.archivo.replace('/', '-');
  const html = path.join(temporal, `${nombre}.html`), png = path.join(temporal, `${nombre}.png`);
  fs.writeFileSync(html, pagina({ ...p, fotos: await p.fotos() }));
  await promisify(execFile)(CHROME, ['--headless', '--hide-scrollbars', '--force-device-scale-factor=2', `--user-data-dir=${path.join(temporal, `perfil-${nombre}`)}`, '--window-size=1200,630', `--screenshot=${png}`, `file://${html}`], { timeout: 60000 });
  const info = await sharp(png).resize(1200, 630).flatten({ background: '#fff' }).jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(`${DESTINO}/${p.archivo}.jpg`);
  console.log(`✓ ${p.archivo}.jpg ${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB`);
};
// De a cuatro, para no abrir veinte navegadores juntos
await Promise.all(Array.from({ length: 4 }, async () => { while (portadas.length) await armar(portadas.shift()); }));
fs.rmSync(temporal, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
