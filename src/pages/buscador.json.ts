import type { APIRoute } from 'astro';
import { categories } from '../data/categories';

/**
 * Índice liviano del catálogo para el buscador del inicio. Se descarga recién
 * cuando alguien enfoca el campo, así no pesa en la carga de la página.
 */
const productos = categories.flatMap(c =>
  c.productos.map(p => ({
    id: p.id,
    nombre: p.nombre,
    marca: p.marca,
    presentacion: p.presentacion,
    imagen: p.imagen,
    slug: c.slug,
    categoria: c.name,
  }))
);

export const GET: APIRoute = () =>
  new Response(JSON.stringify(productos), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
