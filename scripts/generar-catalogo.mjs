#!/usr/bin/env node
/**
 * Genera src/data/products.ts y public/images/productos/ a partir del catálogo
 * de la tienda de la distribuidora.
 *
 *   node scripts/generar-catalogo.mjs <carpeta>
 *
 * La carpeta tiene que traer:
 *   catalogo.json   { categorias: [{ id, name, priority }],
 *                     productos:  [{ id, sku, name, categoria, priority, active, imagen }] }
 *                   `categoria` es el id de la categoría e `imagen` la clave de la foto.
 *                   `priority` es la ponderación: el menor va primero y, a igualdad, se
 *                   ordena por nombre, igual que en la tienda.
 *   originales/     las fotos, con el nombre de archivo de esa clave.
 *
 * El export no debe incluir precios, costos ni datos de clientes: este repo termina
 * en un sitio público. Sólo se publican los productos activos que tienen foto.
 *
 * Marca y presentación no vienen en columnas propias: están embebidas en el
 * nombre ("<producto> - <marca> x <presentación>") con un espaciado irregular, así
 * que se parsean de derecha a izquierda (primero la presentación, después la marca).
 *
 * Los ids de los productos son anclas ya indexadas (#producto-<id>). Los que existían
 * antes de la tienda nueva conservan el suyo, que se busca por código en
 * scripts/ids-indexados.json; los demás usan el id de la tienda.
 *
 * El mapeo de categoría a slug del sitio vive en src/data/categories.ts y es
 * deliberadamente manual: los slugs ya están indexados por Google y no deben cambiar
 * aunque la tienda renombre una categoría.
 */
import fs from 'node:fs';
import path from 'node:path';

const SALIDA = 'src/data/products.ts';
const FOTOS = 'public/images/productos';

// ------------------------------------------------- nombre / marca / presentación

const UNIDADES = 'gr?s?|kgs?|ml|lts?|l|cc|un?i?d?a?d?e?s?|u';
const RE_PRESENTACION = new RegExp(`\\s*[x×]?\\s*([\\d]+(?:[.,]\\d+)?)\\s*(${UNIDADES})\\.?\\s*$`, 'i');
const RE_PRESENTACION_CON_X = new RegExp(`\\s*[x×]\\s*([\\d]+(?:[.,]\\d+)?)\\s*(${UNIDADES})\\.?\\s*$`, 'i');

function normalizarUnidad(u) {
  const l = u.toLowerCase();
  if (/^k/.test(l)) return 'kg';
  if (/^ml$/.test(l)) return 'ml';
  if (/^cc$/.test(l)) return 'cc';
  if (/^lt?s?$/.test(l)) return 'L';
  if (/^g/.test(l)) return 'gr';
  return 'u';
}

function limpiar(s) {
  return s.replace(/\s+/g, ' ').replace(/[\s\-–,]+$/, '').replace(/^[\s\-–,]+/, '').trim();
}

function formatearPresentacion(cantidad, unidad) {
  return `${cantidad.replace(',', '.')} ${normalizarUnidad(unidad)}`;
}

export function parseNombre(crudo) {
  let resto = crudo.trim().replace(/\s+/g, ' ');
  let presentacion = null;

  const m = resto.match(RE_PRESENTACION_CON_X);
  if (m) {
    presentacion = formatearPresentacion(m[1], m[2]);
    resto = resto.slice(0, m.index).trim();
  }

  let marca = null;
  let nombre = resto;
  const corte = resto.lastIndexOf('-');
  if (corte > 0) {
    const izq = resto.slice(0, corte).trim();
    const der = resto.slice(corte + 1).trim();
    if (izq.length >= 3 && der.length >= 2 && !/^\d/.test(der)) {
      nombre = izq;
      marca = der;
    }
  }

  // Algunos registros escriben la presentación pegada a la marca y sin la "x"
  // ("... - Julicroc 90gr"). Se recupera desde el final de la marca.
  if (marca && !presentacion) {
    const mm = marca.match(RE_PRESENTACION);
    if (mm && mm.index > 0) {
      presentacion = formatearPresentacion(mm[1], mm[2]);
      marca = limpiar(marca.slice(0, mm.index));
    }
  }

  // Otros la escriben antes de la marca: "Premezcla Universal x 10kg - Doña Pacha".
  if (marca && !presentacion) {
    const mn = nombre.match(RE_PRESENTACION_CON_X);
    if (mn) {
      presentacion = formatearPresentacion(mn[1], mn[2]);
      nombre = nombre.slice(0, mn.index);
    }
  }

  return { nombre: limpiar(nombre), marca: marca ? limpiar(marca) : null, presentacion };
}

// ---------------------------------------------------------------- generación

/** "Fideos Tallarín - Smams x 300 gr" -> "fideos-tallarin-smams-300-gr" */
function nombreDeArchivo(p) {
  return [p.nombre, p.marca, p.presentacion].filter(Boolean).join(' ')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function main() {
  const carpeta = process.argv[2];
  if (!carpeta || !fs.existsSync(path.join(carpeta, 'catalogo.json'))) {
    console.error('Uso: node scripts/generar-catalogo.mjs <carpeta con catalogo.json y originales/>');
    process.exit(1);
  }

  const fuente = JSON.parse(fs.readFileSync(path.join(carpeta, 'catalogo.json'), 'utf8'));
  const indexados = JSON.parse(fs.readFileSync('scripts/ids-indexados.json', 'utf8'));
  const porPonderacion = (a, b) =>
    a.priority - b.priority || a.name.localeCompare(b.name, 'es', { ignorePunctuation: true });
  const ordenadas = fuente.categorias.toSorted(porPonderacion);
  const categorias = new Map(ordenadas.map(c => [c.id, c.name.trim().replace(/\s+/g, ' ')]));

  // Agrupados por categoría y, dentro de cada una, por ponderación.
  const productos = ordenadas.flatMap(c =>
    fuente.productos.filter(p => p.categoria === c.id && p.active && p.imagen).sort(porPonderacion)
  ).map(p => ({
    id: indexados[p.sku] ?? p.id,
    ...parseNombre(p.name),
    imagen: path.basename(p.imagen),
    categoria: categorias.get(p.categoria),
  }));

  // El nombre del archivo describe el producto. Si dos coinciden, se agrega el final del id.
  // Se recorren en un orden fijo para que cambiar la ponderación no renombre fotos.
  fs.mkdirSync(FOTOS, { recursive: true });
  const usados = new Set();
  for (const p of productos.toSorted((a, b) => a.id.localeCompare(b.id))) {
    let archivo = nombreDeArchivo(p);
    if (usados.has(archivo)) archivo += `-${p.id.slice(-6)}`;
    usados.add(archivo);
    archivo += path.extname(p.imagen);
    fs.copyFileSync(path.join(carpeta, 'originales', p.imagen), path.join(FOTOS, archivo));
    p.imagen = `/images/productos/${archivo}`;
  }

  const ts = `// ARCHIVO GENERADO — no editar a mano.
// Se regenera con: node scripts/generar-catalogo.mjs <carpeta>
// Fuente: catálogo de la tienda de la distribuidora.

export interface Product {
  id: string;
  /** Nombre del producto sin marca ni presentación. */
  nombre: string;
  /** Marca comercial, o null si el nombre no la separa. */
  marca: string | null;
  /** Presentación normalizada, p. ej. "200 gr", "473 ml", "12 u". */
  presentacion: string | null;
  /** Ruta de la foto dentro del sitio. */
  imagen: string;
  /** Nombre de la categoría tal como viene de la tienda. */
  categoria: string;
}

/** Nombres de las categorías según su ponderación en la tienda. */
export const ordenCategorias: string[] = ${JSON.stringify([...categorias.values()], null, 2)};

/** Dentro de cada categoría, el orden es el de la ponderación en la tienda. */
export const products: Product[] = ${JSON.stringify(productos, null, 2)};
`;

  fs.writeFileSync(SALIDA, ts);

  const enUso = new Set(productos.map(p => path.basename(p.imagen)));
  const sobran = fs.readdirSync(FOTOS).filter(f => !enUso.has(f));

  console.log(`${SALIDA}: ${productos.length} productos en ${new Set(productos.map(p => p.categoria)).size} categorías`);
  console.log(`  con marca: ${productos.filter(p => p.marca).length}`);
  console.log(`  con presentación: ${productos.filter(p => p.presentacion).length}`);
  if (sobran.length) console.log(`  fotos de ${FOTOS} que ya no se usan y se pueden borrar:\n    ${sobran.join('\n    ')}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
