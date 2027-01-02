import type { APIRoute } from 'astro';
import { categories, totalProductos } from '../data/categories';
import { marcasActivas } from '../data/marcas';
import { provincias } from '../data/provincias';

/**
 * /llms.txt generado desde el catálogo real.
 *
 * Antes era un archivo estático en public/ con "300 productos en 22 categorías"
 * escrito a mano, que quedaba desfasado en cuanto cambiaba el catálogo.
 */
const catalogo = categories.map(c => `${c.name} (${c.count})`).join(' · ');

const texto = `# Distribuidora Sin Gluten - Mayorista Sin Gluten y Sin TACC en Cuyo, Argentina

## Descripción
Distribuidora mayorista de productos sin gluten y sin TACC con más de 10 años de trayectoria.
Abastecemos dietéticas, almacenes, supermercados, restaurantes y gastronomía en Mendoza, San Juan y San Luis.
Todos los productos están certificados por ANMAT como libres de gluten.
"Sin TACC" es la expresión argentina equivalente a "sin gluten": designa productos libres de Trigo, Avena, Cebada y Centeno.

## Contacto
- WhatsApp: +54 9 261 508-0439
- Email: singlutenmendoza@gmail.com
- Horario: Lunes a Viernes, 9 a 18hs

## Cobertura geográfica
${provincias.map(p => `- ${p.name} (${p.departamentos} departamentos): ${p.zonas.flatMap(z => z.departamentos.map(d => d.nombre)).join(', ')}. https://www.distribuidorasingluten.com.ar/cobertura/${p.slug}/`).join('\n')}

## Catálogo
${totalProductos} productos en ${categories.length} categorías, todos con certificación ANMAT:
${catalogo}.

Cada categoría tiene su página con el listado completo de productos, marca y presentación:
${categories.map(c => `- ${c.name} sin gluten al por mayor: https://www.distribuidorasingluten.com.ar/categorias/${c.slug}/`).join('\n')}

## Marcas
Cada marca tiene su página con los productos que distribuimos (listado completo: https://www.distribuidorasingluten.com.ar/marcas/):
${marcasActivas.map(m => `- ${m.name} sin gluten al por mayor (${m.porCategoria.map(g => g.categoria.name).join(', ')}): https://www.distribuidorasingluten.com.ar/marcas/${m.slug}/`).join('\n')}

## Condiciones de venta
Lo que no está en el catálogo, como cerveza o pochoclo sin gluten, se consigue a pedido para comercios.
Solo venta mayorista a comercios. No vendemos al público en general.
Pedido mínimo según tipo de comercio (dietéticas, almacenes, supermercados, gastronomía).

## Preguntas frecuentes
P: ¿Cuáles son los requisitos para convertirse en cliente mayorista?
R: Solo trabajamos con comercios: dietéticas, almacenes, supermercados, restaurantes y servicios de catering.

P: ¿Todos sus productos están certificados como libres de gluten por ANMAT?
R: Sí. Los ${totalProductos} productos del catálogo cuentan con certificación ANMAT como libres de gluten.

P: ¿Realizan envíos a toda Argentina o solo a Cuyo?
R: Distribución directa en Mendoza, San Juan y San Luis. Otras provincias se evalúan caso a caso.

## Sitio web
https://www.distribuidorasingluten.com.ar
`;

export const GET: APIRoute = () =>
  new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
