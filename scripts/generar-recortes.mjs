#!/usr/bin/env node
/**
 * Genera los recortes (PNG sin fondo → WebP) que se ven parados en la góndola
 * del inicio, en las tarjetas de categoría y en el encabezado de cada categoría.
 *
 *   node scripts/generar-recortes.mjs            (todas las categorías)
 *   node scripts/generar-recortes.mjs galletas   (sólo una)
 *
 * Toma una foto del catálogo por categoría, le saca el fondo blanco y la
 * recorta al ras para que el producto apoye en el estante. El resultado queda
 * en public/images/gondola/<slug>.webp y el tamaño en src/data/recortes.json.
 *
 * Para cambiar el producto de una categoría, editá scripts/recortes-elegidos.json con
 * el id que figura en src/data/products.ts y volvé a correr el script. Si una categoría
 * no tiene recorte, el sitio usa la foto original.
 */
import fs from 'node:fs';
import sharp from 'sharp';

const elegidos = JSON.parse(fs.readFileSync('scripts/recortes-elegidos.json', 'utf8'));
const SALIDA = 'public/images/gondola';
const INDICE = 'src/data/recortes.json';
const ALTO = 480;
const ANCHO = 440;

/** Luminosidad y croma mínimos/máximos para considerar un píxel como fondo o sombra. */
const LUZ_MIN = 205;
const CROMA_MAX = 14;

/** Devuelve al fondo las manchas sueltas (ruido JPEG) que no son parte del producto. */
function limpiarMotas(visto, w, h) {
  const marca = new Uint8Array(w * h);
  for (let inicio = 0; inicio < w * h; inicio++) {
    if (visto[inicio] || marca[inicio]) continue;
    const grupo = [inicio];
    marca[inicio] = 1;
    for (let k = 0; k < grupo.length; k++) {
      const i = grupo[k], x = i % w;
      for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) {
        if (j >= 0 && j < w * h && !visto[j] && !marca[j]) { marca[j] = 1; grupo.push(j); }
      }
    }
    if (grupo.length < w * h * 0.004) for (const i of grupo) visto[i] = 1;
  }
}

/**
 * Recupera las partes blancas del envase que se confundieron con el fondo: todo
 * punto que tiene producto a ambos lados, arriba y abajo, es producto. Con
 * `amplio` alcanza con uno de los dos ejes (bolsas rectangulares de borde blanco).
 */
function rellenarSilueta(visto, w, h, amplio) {
  const izq = new Int32Array(h).fill(w), der = new Int32Array(h).fill(-1);
  const sup = new Int32Array(w).fill(h), inf = new Int32Array(w).fill(-1);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (visto[y * w + x]) continue;
    izq[y] = Math.min(izq[y], x); der[y] = x;
    sup[x] = Math.min(sup[x], y); inf[x] = y;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const enFila = x > izq[y] && x < der[y], enColumna = y > sup[x] && y < inf[x];
    if (amplio ? enFila || enColumna : enFila && enColumna) visto[y * w + x] = 0;
  }
}

async function recortar(entrada, envaseBlanco) {
  const { data, info } = await sharp(entrada)
    .flatten({ background: '#fff' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const salida = Buffer.alloc(w * h * 4);
  const visto = new Uint8Array(w * h);
  const pila = [];

  const esFondo = i => {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    const min = Math.min(r, g, b);
    return min >= LUZ_MIN && Math.max(r, g, b) - min <= CROMA_MAX;
  };
  const visitar = i => {
    if (!visto[i] && esFondo(i)) { visto[i] = 1; pila.push(i); }
  };

  for (let x = 0; x < w; x++) { visitar(x); visitar((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { visitar(y * w); visitar(y * w + w - 1); }
  while (pila.length) {
    const i = pila.pop();
    const x = i % w;
    if (x > 0) visitar(i - 1);
    if (x < w - 1) visitar(i + 1);
    if (i >= w) visitar(i - w);
    if (i < w * (h - 1)) visitar(i + w);
  }

  limpiarMotas(visto, w, h);
  rellenarSilueta(visto, w, h, envaseBlanco);

  // El fondo pasa a ser sombra: negro con la opacidad que le falta para el blanco.
  // Así las sombras suaves y los bordes se funden sobre cualquier color.
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let i = 0; i < w * h; i++) {
    if (visto[i]) {
      const luz = (data[i * 3] + data[i * 3 + 1] + data[i * 3 + 2]) / 3;
      const a = 255 - luz;
      salida[i * 4 + 3] = a < 10 ? 0 : a;
      continue;
    }
    data.copy(salida, i * 4, i * 3, i * 3 + 3);
    salida[i * 4 + 3] = 255;
  }
  // Recuadro del producto: se ignoran filas y columnas con píxeles sueltos (ruido JPEG).
  const filas = new Uint32Array(h), columnas = new Uint32Array(w);
  for (let i = 0; i < w * h; i++) if (!visto[i]) { filas[(i / w) | 0]++; columnas[i % w]++; }
  const minF = w * 0.015, minC = h * 0.015;
  for (let y = 0; y < h; y++) if (filas[y] > minF) { y0 = Math.min(y0, y); y1 = y; }
  for (let x = 0; x < w; x++) if (columnas[x] > minC) { x0 = Math.min(x0, x); x1 = x; }

  return sharp(salida, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
    .resize({ width: ANCHO, height: ALTO, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80, alphaQuality: 90, effort: 6 })
    .toBuffer({ resolveWithObject: true });
}

const texto = fs.readFileSync('src/data/products.ts', 'utf8');
const desde = texto.indexOf('= [', texto.indexOf('products: Product[]')) + 2;
const productos = JSON.parse(texto.slice(desde, texto.indexOf('\n];', desde) + 2).replace(/,(\s*\])/, '$1'));
const porId = new Map(productos.map(p => [p.id, p]));

const pedido = process.argv[2];
const slugs = Object.keys(elegidos).filter(s => !pedido || s === pedido);
const indice = fs.existsSync(INDICE) ? JSON.parse(fs.readFileSync(INDICE, 'utf8')) : {};
fs.mkdirSync(SALIDA, { recursive: true });

for (const slug of slugs) {
  // `producto` puede ser un id del catálogo o la ruta de una foto del repo.
  const { producto: valor, envaseBlanco = false } = elegidos[slug];
  const producto = valor.includes('/') ? { id: null, nombre: 'foto', archivo: valor } : porId.get(valor);
  if (!producto) { console.error(`✗ ${slug}: el producto ${valor} ya no está en el catálogo`); continue; }
  const { data, info } = await recortar(producto.archivo ?? `public${producto.imagen}`, envaseBlanco);
  fs.writeFileSync(`${SALIDA}/${slug}.webp`, data);
  indice[slug] = { id: producto.id, ancho: info.width, alto: info.height };
  console.log(`✓ ${slug}: ${producto.nombre} ${producto.marca ?? ''} ${info.width}×${info.height}, ${(data.length / 1024).toFixed(0)} KB`);
}
fs.writeFileSync(INDICE, JSON.stringify(indice, null, 2) + '\n');
