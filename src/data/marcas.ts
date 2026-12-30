import { categories, type Category, type Product } from './categories.ts';

export interface Marca {
  slug: string;
  name: string;
  /** Logo de 480×320, o null si no tenemos uno: se muestra el nombre. */
  logo: string | null;
  count: number;
  /** Productos agrupados por categoría, en el orden de la tienda. */
  porCategoria: { categoria: Category; productos: Product[] }[];
  productos: Product[];
}

/**
 * Marcas con página propia en /marcas/<slug>/.
 *
 * Igual que en categories.ts, `slug` y `name` son la parte estable: no deben
 * cambiar una vez publicados. `alias` son las otras formas en que la marca viene
 * escrita en products.ts e `ids` suma productos cuyo nombre no separa la marca.
 *
 * Para agregar una: sumarla acá, crear src/content/marcas/<slug>.yaml y generar
 * el logo con scripts/generar-logos.mjs y la imagen con scripts/generar-compartir.mjs.
 */
const registro: { slug: string; name: string; alias?: string[]; ids?: string[]; sinLogo?: boolean }[] = [
  { slug: 'amadda', name: 'Amadda' },
  { slug: 'arrozen', name: 'Arrozen' },
  { slug: 'banda-naranja', name: 'Banda Naranja' },
  { slug: 'bio', name: 'Bio' },
  { slug: 'blue-patna', name: 'Blue Patna' },
  { slug: 'cabronas', name: 'Cabronas' },
  { slug: 'condiment', name: 'Condiment' },
  { slug: 'crackines', name: 'Crackines' },
  { slug: 'delicel', name: 'Delicel' },
  { slug: 'dimax', name: 'Dimax' },
  { slug: 'dona-pacha', name: 'Doña Pacha' },
  { slug: 'dona-rosa', name: 'Doña Rosa' },
  { slug: 'doninas', name: 'Doninas' },
  { slug: 'el-colono', name: 'El Colono' },
  { slug: 'five-food', name: 'Five Food', sinLogo: true },
  { slug: 'franks', name: 'Franks' },
  { slug: 'gran-valle', name: 'Gran Valle' },
  { slug: 'julicroc', name: 'Julicroc' },
  { slug: 'kapac', name: 'Kapac' },
  { slug: 'lennys', name: 'Lenny’s' },
  { slug: 'lulemuu', name: 'Lulemuu' },
  { slug: 'madovic', name: 'Madovic' },
  { slug: 'mapsa', name: 'Mapsa' },
  { slug: 'molinos-del-bosque', name: 'Molinos del Bosque', alias: ['Molino del Bosque'] },
  { slug: 'nani', name: 'Nani' },
  { slug: 'naquet', name: 'Naquet' },
  { slug: 'natural-sur', name: 'Natural Sur' },
  { slug: 'natuzen', name: 'Natuzen' },
  { slug: 'nutrisa', name: 'Nutrisa' },
  { slug: 'onza-de-oro', name: 'Onza de Oro' },
  { slug: 'oreo', name: 'Oreo', ids: ['cmhhz909000wctl0cdgkrsqw1'] },
  { slug: 'orieta', name: 'Orieta' },
  { slug: 'orox', name: 'Orox' },
  { slug: 'patagonia-grains', name: 'Patagonia Grains' },
  { slug: 'pergola', name: 'Pérgola' },
  { slug: 'pizarro', name: 'Pizarro' },
  { slug: 'praat', name: 'Praat' },
  { slug: 'risky-dit', name: 'Risky Dit' },
  { slug: 'santa-maria', name: 'Santa María' },
  { slug: 'smams', name: 'Smams' },
  { slug: 'soyarroz', name: 'Soyarroz' },
  { slug: 'tratenfu', name: 'Tratenfu' },
  { slug: 'wakas', name: 'Wakas' },
  { slug: 'zannas', name: 'Zanna’s', alias: ['Zanna´s'] },
];

/** Todas las marcas con página, por orden alfabético. */
export const marcas: Marca[] = registro.map(({ slug, name, alias = [], ids = [], sinLogo }) => {
  const nombres = [name, ...alias];
  const porCategoria = categories
    .map(categoria => ({
      categoria,
      productos: categoria.productos.filter(p => (p.marca && nombres.includes(p.marca)) || ids.includes(p.id)),
    }))
    .filter(g => g.productos.length > 0);
  const productos = porCategoria.flatMap(g => g.productos);
  return { slug, name, logo: sinLogo ? null : `/images/marcas/${slug}.webp`, count: productos.length, porCategoria, productos };
});

/** Las que hoy tienen productos. Las demás conservan su página, con un aviso, y figuran en /marcas/. */
export const marcasActivas = marcas.filter(m => m.count > 0);

/** Las de surtido más amplio primero. */
export const marcasPorSurtido = marcasActivas.toSorted((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'es'));

const porNombre = new Map(registro.flatMap((r, i) => [r.name, ...(r.alias ?? [])].map(n => [n, marcas[i]] as const)));

/** Marca con página que corresponde al nombre que trae el producto, si existe. */
export const marcaDe = (nombre: string): Marca | undefined => porNombre.get(nombre);

/** Otras marcas que comparten categorías: primero las que más coinciden. Sin productos, las de más surtido. */
export function marcasRelacionadas(marca: Marca, cantidad = 6): Marca[] {
  if (marca.count === 0) return marcasPorSurtido.slice(0, cantidad);
  const propias = new Set(marca.porCategoria.map(g => g.categoria.slug));
  return marcasPorSurtido
    .filter(m => m.slug !== marca.slug)
    .map(m => ({ m, comunes: m.porCategoria.filter(g => propias.has(g.categoria.slug)).length }))
    .filter(x => x.comunes > 0)
    .toSorted((a, b) => b.comunes - a.comunes)
    .slice(0, cantidad)
    .map(x => x.m);
}
