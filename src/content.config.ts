import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Contenido editorial de cada categoría.
 *
 * Un archivo YAML por slug en src/content/categorias/. El id de la entrada
 * es el nombre del archivo y tiene que coincidir con el `slug` de la
 * categoría en src/data/categories.ts.
 *
 * Los campos `marcas`, `presentaciones` y `minimoCompra` son datos que sólo
 * tiene el cliente. Mientras estén en null la sección no se renderiza: la
 * página no muestra huecos ni texto de relleno.
 */
const categorias = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/categorias' }),
  schema: z.object({
    /** Opcionales: reemplazan el título y la descripción que muestra Google. */
    titulo: z.string().max(65).nullable().default(null),
    descripcion: z.string().max(160).nullable().default(null),

    /** 1-2 párrafos de apertura, propios de esta categoría. */
    intro: z.string().min(120),

    /** Secciones de cuerpo. Cada `titulo` se renderiza como <h2> real. */
    secciones: z
      .array(
        z.object({
          titulo: z.string(),
          /** Párrafos separados por una línea en blanco. */
          cuerpo: z.string(),
        })
      )
      .min(2),

    /**
     * Opcional: sobrescribe la lista de marcas. Si queda en null se deriva
     * automáticamente del catálogo (products.ts), que es lo habitual.
     */
    marcas: z.array(z.string()).nullable().default(null),

    /** TODO cliente: presentaciones, bultos y unidades por caja. */
    presentaciones: z.string().nullable().default(null),

    /** TODO cliente: mínimo de compra para esta categoría. */
    minimoCompra: z.string().nullable().default(null),

    /** Slugs de categorías relacionadas para el enlazado cruzado. */
    relacionadas: z.array(z.string()).min(3).max(6),
  }),
});

/** Textos de cada marca. El nombre del archivo es el `slug` de src/data/marcas.ts. */
const marcas = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/marcas' }),
  schema: z.object({
    /** Qué productos tiene, para la descripción que muestra Google. */
    resumen: z.string().max(72),
    /** Presentación de la marca, según lo que hay en el catálogo. */
    intro: z.string().min(80),
    /** Para qué comercios sirve y cómo exhibirla. */
    comercio: z.string().min(120),
  }),
});

/** Guías: preguntas que la gente busca en Google. El nombre del archivo es la URL en /guias/. */
const guias = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/guias' }),
  schema: z.object({
    /** La pregunta, tal cual se busca. Es el <h1>. */
    pregunta: z.string(),
    titulo: z.string().max(65),
    descripcion: z.string().max(160),
    /** Respuesta directa, antes de cualquier explicación. */
    respuesta: z.string().min(80),
    secciones: z.array(z.object({ titulo: z.string(), cuerpo: z.string() })).min(2),
    /** Slug de la categoría con la que se relaciona: de ahí salen los productos. */
    categoria: z.string(),
    /** Opcional: qué productos mostrar, por nombre (expresión regular). */
    filtro: z.string().nullable().default(null),
    orden: z.number(),
  }),
});

export const collections = { categorias, marcas, guias };
