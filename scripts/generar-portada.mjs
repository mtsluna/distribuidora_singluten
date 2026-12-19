#!/usr/bin/env node
/**
 * Arma las fotos con productos del catálogo: la portada, sobre una mesa blanca, y
 * la de "Por qué somos", sin fondo para ir sobre cualquier color.
 *
 *   node scripts/generar-portada.mjs              (todas)
 *   node scripts/generar-portada.mjs mayoristas   (sólo una)
 *
 * Para cambiar un producto, reemplazá su id por otro de src/data/products.ts.
 * Conviene que el envase tenga los bordes de color (los blancos se confunden con el fondo)
 * y que la foto sea nítida: mirarla a tamaño real antes de elegirla.
 * x, y: centro del producto. alto: tamaño antes de girar. giro: grados.
 *
 * Las fotos del catálogo miden 800 px. Cada portada se arma a `escala` (para pantallas
 * de alta densidad) sin estirar ningún producto, y de ahí sale la versión de `chica` px.
 */
import fs from 'node:fs';
import sharp from 'sharp';

const FONDO = '#ffffff';
const TRANSPARENTE = { r: 0, g: 0, b: 0, alpha: 0 };
const POLVORONES = 'cmhhz8i3900kotl0clu8oc2da';
const TOSTADAS = 'cmhhz88g900estl0ch0w1oych';
const ALFAJOR_BOSQUE = 'cmhhz8vxu00tctl0cr11pwm96';
const ALFAJOR_CHOCOLATE = 'cmhhz8vqo00t8tl0clv6491jx';
const PALITOS = 'cmhhz8tw500s0tl0cemp76v12';
const NACHOS = 'cmhhz82on00bktl0c78fx0y6i';
const GALLETAS = '627e959a-d5d9-42c8-aa72-a02b57f2fe9c';
const FIDEOS = '2b8ab0d6-6721-4cf9-871a-1e2fff528442';
const PIZZA = '76c1b228-6ef6-4962-b833-a56a290272f1';
const CHIPA = '2201813b-10d5-4250-916f-e902dd75c8e8';

/** Envases con una parte blanca, que sola se confundiría con el fondo: se rellena todo su contorno. */
const CON_BLANCO = new Set([POLVORONES]);

const pedida = process.argv[2];
const portadas = [
  {
    archivo: 'portada', ancho: 1600, alto: 1000, escala: 1.32, chica: 1056,
    productos: [
      { id: POLVORONES, x: 420, y: 300, alto: 515, giro: -13 },
      { id: TOSTADAS, x: 885, y: 270, alto: 485, giro: 7 },
      { id: NACHOS, x: 1322, y: 335, alto: 515, giro: 13 },
      { id: ALFAJOR_CHOCOLATE, x: 300, y: 800, alto: 310, giro: 17 },
      { id: PALITOS, x: 730, y: 790, alto: 500, giro: -12 },
      { id: ALFAJOR_BOSQUE, x: 1145, y: 815, alto: 310, giro: 10 },
    ],
  },
  {
    archivo: 'portada-chica', ancho: 780, alto: 620, escala: 2, chica: 780,
    productos: [
      { id: POLVORONES, x: 205, y: 190, alto: 330, giro: -12 },
      { id: TOSTADAS, x: 560, y: 180, alto: 315, giro: 9 },
      { id: ALFAJOR_BOSQUE, x: 240, y: 490, alto: 190, giro: 14 },
      { id: PALITOS, x: 575, y: 500, alto: 310, giro: -11 },
    ],
  },
  {
    archivo: 'mayoristas', ancho: 1040, alto: 456, escala: 2, chica: 1040, sinFondo: true,
    productos: [
      { id: GALLETAS, x: 160, y: 214, alto: 330, giro: -9 },
      { id: FIDEOS, x: 400, y: 242, alto: 355, giro: 7 },
      { id: PIZZA, x: 633, y: 210, alto: 325, giro: -6 },
      { id: CHIPA, x: 885, y: 240, alto: 345, giro: 8 },
    ],
  },
  {
    archivo: 'mayoristas-tres', ancho: 810, alto: 456, escala: 2, chica: 810, sinFondo: true,
    productos: [
      { id: GALLETAS, x: 160, y: 214, alto: 330, giro: -9 },
      { id: FIDEOS, x: 400, y: 242, alto: 355, giro: 7 },
      { id: PIZZA, x: 640, y: 210, alto: 325, giro: -6 },
    ],
  },
].filter(p => !pedida || p.archivo === pedida);

/** Relleno del envase fila por fila, de borde a borde, para no perder las partes blancas. */
function rellenar(mascara, data, w, h) {
  const bordes = [[], []];
  for (let y = 0; y < h; y++) {
    let izq = w, der = -1;
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 3;
      if (Math.min(data[i], data[i + 1], data[i + 2]) < 250) { izq = Math.min(izq, x); der = x; }
    }
    bordes[0].push(izq); bordes[1].push(der);
  }
  // La mediana de las filas vecinas descarta los píxeles sueltos
  const mediana = (lista, y) => { const v = lista.slice(Math.max(0, y - 6), y + 7).sort((a, b) => a - b); return v[v.length >> 1]; };
  for (let y = 0; y < h; y++) {
    if (bordes[1][y] < 0) continue;
    for (let x = mediana(bordes[0], y); x <= mediana(bordes[1], y); x++) mascara[y * w + x] = 255;
  }
}

/** Le saca el fondo blanco a la foto y devuelve el producto al ras, con el borde suavizado. */
async function recortar(foto, conBlanco) {
  const { data, info } = await sharp(foto).flatten({ background: '#fff' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info, n = w * h;
  const vecinos = i => [i % w ? i - 1 : -1, i % w < w - 1 ? i + 1 : -1, i - w, i + w].filter(j => j >= 0 && j < n);
  const esClaro = i => {
    const min = Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);
    return min >= 222 && Math.max(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]) - min <= 14;
  };

  // El fondo es todo lo claro que se alcanza desde los bordes
  const fondo = new Uint8Array(n), pila = [];
  const visitar = i => { if (!fondo[i] && esClaro(i)) { fondo[i] = 1; pila.push(i); } };
  for (let x = 0; x < w; x++) { visitar(x); visitar(n - w + x); }
  for (let y = 0; y < h; y++) { visitar(y * w); visitar(y * w + w - 1); }
  while (pila.length) vecinos(pila.pop()).forEach(visitar);

  // El producto es la mancha más grande de lo que queda
  const visto = new Uint8Array(n);
  let producto = [];
  for (let i = 0; i < n; i++) {
    if (fondo[i] || visto[i]) continue;
    const mancha = [i];
    visto[i] = 1;
    for (let k = 0; k < mancha.length; k++) for (const j of vecinos(mancha[k])) if (!fondo[j] && !visto[j]) { visto[j] = 1; mancha.push(j); }
    if (mancha.length > producto.length) producto = mancha;
  }
  const mascara = Buffer.alloc(n);
  for (const i of producto) mascara[i] = 255;
  if (conBlanco) rellenar(mascara, data, w, h);

  // Se achica apenas para que no quede el filo blanco de la foto
  const alfa = await sharp(mascara, { raw: { width: w, height: h, channels: 1 } }).blur(1.8).linear(3, -520).toColourspace('b-w').raw().toBuffer();
  const salida = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) { data.copy(salida, i * 4, i * 3, i * 3 + 3); salida[i * 4 + 3] = alfa[i]; }
  const png = await sharp(salida, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
  return sharp(png).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 }).png().toBuffer();
}

/** Sombra con la forma del producto. `margen` le da lugar al desenfoque. */
async function sombra(png, margen, desenfoque, opacidad) {
  const conMargen = await sharp(png).extend({ top: margen, bottom: margen, left: margen, right: margen, background: TRANSPARENTE }).png().toBuffer();
  const alfa = await sharp(conMargen).extractChannel(3).toBuffer();
  const { data, info } = await sharp(alfa).blur(desenfoque).linear(opacidad, 0).toColourspace('b-w').raw().toBuffer({ resolveWithObject: true });
  const salida = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) { salida[i * 4] = 38; salida[i * 4 + 1] = 34; salida[i * 4 + 2] = 28; salida[i * 4 + 3] = data[i]; }
  return sharp(salida, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

/** Recorta lo que se sale del lienzo: sharp no acepta piezas más grandes ni posiciones negativas. */
async function ubicar(png, izquierda, arriba, ancho, alto) {
  const { width, height } = await sharp(png).metadata();
  const left = Math.max(0, -izquierda), top = Math.max(0, -arriba);
  const w = Math.min(width - left, ancho - Math.max(0, izquierda)), h = Math.min(height - top, alto - Math.max(0, arriba));
  return { input: await sharp(png).extract({ left, top, width: w, height: h }).png().toBuffer(), left: Math.max(0, izquierda), top: Math.max(0, arriba) };
}

const texto = fs.readFileSync('src/data/products.ts', 'utf8');
const desde = texto.indexOf('= [', texto.indexOf('products: Product[]')) + 2;
const catalogo = new Map(JSON.parse(texto.slice(desde, texto.indexOf('\n];', desde) + 2).replace(/,(\s*\])/, '$1')).map(p => [p.id, p]));
const recortes = new Map();
await Promise.all([...new Set(portadas.flatMap(p => p.productos.map(x => x.id)))].map(async id => {
  const producto = catalogo.get(id);
  if (!producto) throw new Error(`El producto ${id} ya no está en el catálogo`);
  recortes.set(id, await recortar(`public${producto.imagen}`, CON_BLANCO.has(id)));
}));

for (const { archivo, ancho, alto, escala, chica, sinFondo, productos } of portadas) {
  const capas = [], W = Math.round(ancho * escala), H = Math.round(alto * escala), sombras = (alto / 1000) * escala;
  for (const p of productos) {
    const recorte = recortes.get(p.id), original = await sharp(recorte).metadata();
    const final = p.alto * escala;
    if (final > original.height) console.warn(`  ${p.id}: se estira ${(final / original.height).toFixed(2)}×`);
    // Se gira al doble de tamaño y se achica al final: así el giro no ablanda letras ni bordes
    const doble = await sharp(recorte).resize({ height: original.height * 2, kernel: 'lanczos3' }).png().toBuffer();
    const girado = await sharp(doble).rotate(p.giro, { background: TRANSPARENTE }).png().toBuffer();
    const medidas = await sharp(girado).metadata();
    const pieza = await sharp(girado).resize({ width: Math.round(medidas.width * final / (original.height * 2)) }).sharpen({ sigma: 0.7, m1: 0.4, m2: 1.2 }).png().toBuffer();
    const { width, height } = await sharp(pieza).metadata();
    const x = Math.round(p.x * escala - width / 2), y = Math.round(p.y * escala - height / 2);
    for (const [margen, desenfoque, opacidad, dx, dy] of [[90, 26, 0.3, 14, 26], [24, 5, 0.32, 3, 6]]) {
      const m = Math.round(margen * sombras);
      capas.push(await ubicar(await sombra(pieza, m, desenfoque * sombras, opacidad), x - m + Math.round(dx * sombras), y - m + Math.round(dy * sombras), W, H));
    }
    capas.push(await ubicar(pieza, x, y, W, H));
  }
  const lienzo = await sharp({ create: { width: W, height: H, channels: 4, background: sinFondo ? TRANSPARENTE : FONDO } }).composite(capas).png().toBuffer();
  const salidas = [[`${archivo}-2x.avif`, W], [`${archivo}.avif`, chica]];
  if (archivo !== 'portada') salidas.push([`${archivo}.webp`, chica]); // navegadores sin AVIF
  for (const [nombre, w] of salidas) {
    const imagen = sharp(lienzo).resize(w);
    const info = await (nombre.endsWith('.avif') ? imagen.avif({ quality: 58, effort: 7 }) : imagen.webp({ quality: 76, smartSubsample: true, effort: 6 })).toFile(`public/images/fotos/${nombre}`);
    console.log(`✓ ${nombre} ${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB`);
  }
}
