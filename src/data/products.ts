// ARCHIVO GENERADO — no editar a mano.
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
export const ordenCategorias: string[] = [
  "Galletas",
  "Harinas y Premezclas",
  "Snacks",
  "Fideos y Pastas",
  "Alfajores / Bocadito",
  "Rebozador",
  "Avenas",
  "Budines",
  "Granolas",
  "Cervezas",
  "Palmeritas, Grisines y Rosquitas",
  "Tostadas",
  "Pochoclos",
  "Membrillos",
  "Dulces y Mermeladas",
  "Condimentos",
  "Barras de Cereal / Proteicas",
  "Chocolates / Bocaditos",
  "Pan rallado",
  "Leches",
  "Hojuelas / Almohadillas",
  "Panes Bio / Nutrisa",
  "Tapas de Alfajor",
  "Tortillas",
  "Vainillas y masas secas"
];

/** Dentro de cada categoría, el orden es el de la ponderación en la tienda. */
export const products: Product[] = [
  {
    "id": "cmnv16dpc003ao10dq7o7xb8m",
    "nombre": "Galleta sabor Pasta de Maní",
    "marca": "Delicel",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galleta-sabor-pasta-de-mani-delicel-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz7y40008wtl0chg3wqtdr",
    "nombre": "Galletas sabor Naranja",
    "marca": "Delicel",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-sabor-naranja-delicel-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz7yh70094tl0cfj2kj314",
    "nombre": "Galletas sabor Chocolate",
    "marca": "Delicel",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-sabor-chocolate-delicel-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz7yp20098tl0cxce7zbp7",
    "nombre": "Galletas sabor Coco",
    "marca": "Delicel",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-sabor-coco-delicel-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz7yw5009ctl0c68uz0l0o",
    "nombre": "Galletas sabor Limón",
    "marca": "Delicel",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-sabor-limon-delicel-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz7z45009gtl0cpywh1dq3",
    "nombre": "Galletas sabor Vanillas y Chips",
    "marca": "Delicel",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-sabor-vanillas-y-chips-delicel-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8egu00igtl0ck5c8xwav",
    "nombre": "Galletas sabor Pepas con Membrillo",
    "marca": "Delicel",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-sabor-pepas-con-membrillo-delicel-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8eu600iotl0cie6yxt4w",
    "nombre": "Galletas Dulces sabor Chocolate",
    "marca": "Santa María",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-dulces-sabor-chocolate-santa-maria-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz89gu00fgtl0cxw2etphp",
    "nombre": "Galletas Dulces sabor Coco",
    "marca": "Santa María",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-dulces-sabor-coco-santa-maria-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz89nc00fktl0cqdet8lbd",
    "nombre": "Galletas Dulces sabor Limón",
    "marca": "Santa María",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-dulces-sabor-limon-santa-maria-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8ar300g8tl0cd0dxvy1r",
    "nombre": "Galletas Dulces sabor Scons",
    "marca": "Santa María",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-dulces-sabor-scons-santa-maria-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8awy00gctl0cs7zg9xkr",
    "nombre": "Galletas Dulces sabor Pepas",
    "marca": "Santa María",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-dulces-sabor-pepas-santa-maria-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8b5a00ggtl0c73cnrj0m",
    "nombre": "Galletas Dulces sabor Mechaditas",
    "marca": "Santa María",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-dulces-sabor-mechaditas-santa-maria-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz87c200e8tl0ce32lho5n",
    "nombre": "Galletas Dulces sabor Marmolada",
    "marca": "Santa María",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-dulces-sabor-marmolada-santa-maria-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz87ja00ectl0c9g0mi2k7",
    "nombre": "Galletas Dulces sabor Vainilla",
    "marca": "Santa María",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-dulces-sabor-vainilla-santa-maria-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz888600eotl0cvjew8w1r",
    "nombre": "Obleas sabor Limón",
    "marca": "Santa María",
    "presentacion": "90 gr",
    "imagen": "/images/productos/obleas-sabor-limon-santa-maria-90-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8bj400gotl0cydi81k6e",
    "nombre": "Obleas sabor Frutilla",
    "marca": "Santa María",
    "presentacion": "90 gr",
    "imagen": "/images/productos/obleas-sabor-frutilla-santa-maria-90-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "67a5eb03-77da-4422-84d6-f080de4458e0",
    "nombre": "Obleas sabor Vainilla",
    "marca": "Santa María",
    "presentacion": "90 gr",
    "imagen": "/images/productos/obleas-sabor-vainilla-santa-maria-90-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8bp800gstl0ci9g4flik",
    "nombre": "Galletas de arroz Con Sal",
    "marca": "Risky Dit",
    "presentacion": "100 gr",
    "imagen": "/images/productos/galletas-de-arroz-con-sal-risky-dit-100-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8bv500gwtl0c8la8q5ge",
    "nombre": "Galletas de arroz Sin Sal",
    "marca": "Risky Dit",
    "presentacion": "100 gr",
    "imagen": "/images/productos/galletas-de-arroz-sin-sal-risky-dit-100-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8c2d00h0tl0c7rfhzvup",
    "nombre": "Galletas de arroz Dulce",
    "marca": "Risky Dit",
    "presentacion": "100 gr",
    "imagen": "/images/productos/galletas-de-arroz-dulce-risky-dit-100-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz816700aotl0co081fqfh",
    "nombre": "Galletas Rellenas sabor Vainilla",
    "marca": "Smams",
    "presentacion": "110 gr",
    "imagen": "/images/productos/galletas-rellenas-sabor-vainilla-smams-110-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8fk500j4tl0cq5ux17es",
    "nombre": "Galletas Rellenas sabor Frutilla",
    "marca": "Smams",
    "presentacion": "110 gr",
    "imagen": "/images/productos/galletas-rellenas-sabor-frutilla-smams-110-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8fde00j0tl0c3e6xoffl",
    "nombre": "Galletas Rellenas sabor Chocolate",
    "marca": "Smams",
    "presentacion": "110 gr",
    "imagen": "/images/productos/galletas-rellenas-sabor-chocolate-smams-110-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8fpg00j8tl0c71lig2sa",
    "nombre": "Galletas Rellenas sabor Mousse de chocolate",
    "marca": "Smams",
    "presentacion": "110 gr",
    "imagen": "/images/productos/galletas-rellenas-sabor-mousse-de-chocolate-smams-110-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8fus00jctl0c0oswhjsk",
    "nombre": "Galletas Rellenas sabor Limón",
    "marca": "Smams",
    "presentacion": "110 gr",
    "imagen": "/images/productos/galletas-rellenas-sabor-limon-smams-110-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8h8k00k8tl0cbzcsdy9q",
    "nombre": "Galletas Biscuits",
    "marca": "Smams",
    "presentacion": "120 gr",
    "imagen": "/images/productos/galletas-biscuits-smams-120-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8hga00kctl0ciph6j8q3",
    "nombre": "Galleta de Vainilla con Chip de Chocolate",
    "marca": "Smams",
    "presentacion": "180 gr",
    "imagen": "/images/productos/galleta-de-vainilla-con-chip-de-chocolate-smams-180-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8hn200kgtl0ch31ezajf",
    "nombre": "Galleta de Vainilla con Chip de Chocolate sin azúcar",
    "marca": "Smams",
    "presentacion": "150 gr",
    "imagen": "/images/productos/galleta-de-vainilla-con-chip-de-chocolate-sin-azucar-smams-150-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8hv900kktl0c4agziskf",
    "nombre": "Polvorón de Vainilla Veggie",
    "marca": "Smams",
    "presentacion": "130 gr",
    "imagen": "/images/productos/polvoron-de-vainilla-veggie-smams-130-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8i3900kotl0clu8oc2da",
    "nombre": "Polvorón de Coco Veggie",
    "marca": "Smams",
    "presentacion": "130 gr",
    "imagen": "/images/productos/polvoron-de-coco-veggie-smams-130-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8i9s00kstl0cgr35fac1",
    "nombre": "Polvorón de Limón Veggie",
    "marca": "Smams",
    "presentacion": "130 gr",
    "imagen": "/images/productos/polvoron-de-limon-veggie-smams-130-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8ifi00kwtl0clrnldwqu",
    "nombre": "Polvorón de Vainilla sin azúcar",
    "marca": "Smams",
    "presentacion": "100 gr",
    "imagen": "/images/productos/polvoron-de-vainilla-sin-azucar-smams-100-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8ik500l0tl0c2jwokda5",
    "nombre": "Bizcochos Dulces",
    "marca": "Smams",
    "presentacion": "150 gr",
    "imagen": "/images/productos/bizcochos-dulces-smams-150-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8is400l4tl0c3r1z1fg9",
    "nombre": "Bizcochos Salados",
    "marca": "Smams",
    "presentacion": "150 gr",
    "imagen": "/images/productos/bizcochos-salados-smams-150-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz821q00b8tl0cnfit06ed",
    "nombre": "Galletas Crackers Clásicas",
    "marca": "Smams",
    "presentacion": "150 gr",
    "imagen": "/images/productos/galletas-crackers-clasicas-smams-150-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8iyl00l8tl0cydd2cf0t",
    "nombre": "Galletas Crackers Sin Sal",
    "marca": "Smams",
    "presentacion": "150 gr",
    "imagen": "/images/productos/galletas-crackers-sin-sal-smams-150-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8j6100lctl0ctuxvt3aw",
    "nombre": "Galletas Crackers Con Semillas",
    "marca": "Smams",
    "presentacion": "150 gr",
    "imagen": "/images/productos/galletas-crackers-con-semillas-smams-150-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8jce00lgtl0c2ln8gd43",
    "nombre": "Galleta Choco",
    "marca": "Smams",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galleta-choco-smams-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8ji100lktl0cozlyqn5i",
    "nombre": "Galleta Dulce Pepas de membrillo",
    "marca": "Smams",
    "presentacion": "150 gr",
    "imagen": "/images/productos/galleta-dulce-pepas-de-membrillo-smams-150-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8jnl00lotl0cuje12qfd",
    "nombre": "Galleta Dulce Vainilla",
    "marca": "Smams",
    "presentacion": "150 gr",
    "imagen": "/images/productos/galleta-dulce-vainilla-smams-150-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "82fe2127-60ae-4213-9ed1-49b780a379fa",
    "nombre": "Galletas Surtidas",
    "marca": "Smams",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-surtidas-smams-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8r1h00q8tl0chojim5xr",
    "nombre": "Galletas Mix de 5 Semillas",
    "marca": "Doninas",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-mix-de-5-semillas-doninas-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8r7r00qctl0cw7loz63y",
    "nombre": "Galletas con Chips de Chocolate",
    "marca": "Doninas",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-con-chips-de-chocolate-doninas-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8rf600qgtl0cm93yaejq",
    "nombre": "Galletas Frutos Secos",
    "marca": "Doninas",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-frutos-secos-doninas-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8rkj00qktl0cavbjwaed",
    "nombre": "Galletas con Frutos del Bosque",
    "marca": "Doninas",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-con-frutos-del-bosque-doninas-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8rqq00qotl0cboua4pqq",
    "nombre": "Galletas Coco y Dulce de Leche",
    "marca": "Doninas",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-coco-y-dulce-de-leche-doninas-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8rxh00qstl0c0ubocyog",
    "nombre": "Galletas Chocolate y Maní",
    "marca": "Doninas",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-chocolate-y-mani-doninas-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8s5500qwtl0c1512uh44",
    "nombre": "Galletas Naranja Sin Azucar",
    "marca": "Doninas",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-naranja-sin-azucar-doninas-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8sbi00r0tl0c2qeslpfh",
    "nombre": "Galletas Limón Sin Azúcar",
    "marca": "Doninas",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-limon-sin-azucar-doninas-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8w2u00tgtl0cl22zq7bd",
    "nombre": "Galletas de Chocolate",
    "marca": "Franks",
    "presentacion": "120 gr",
    "imagen": "/images/productos/galletas-de-chocolate-franks-120-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8w7v00tktl0cp7tbtgp3",
    "nombre": "Galletas de Limón",
    "marca": "Franks",
    "presentacion": "120 gr",
    "imagen": "/images/productos/galletas-de-limon-franks-120-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz8wdf00totl0c4wwkx5kw",
    "nombre": "Galletas de Chip de Chocolate",
    "marca": "Franks",
    "presentacion": "120 gr",
    "imagen": "/images/productos/galletas-de-chip-de-chocolate-franks-120-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz909000wctl0cdgkrsqw1",
    "nombre": "Galletas Oreo",
    "marca": null,
    "presentacion": "95 gr",
    "imagen": "/images/productos/galletas-oreo-95-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz90wm00wstl0cfmc8buie",
    "nombre": "Marineras Clásicas",
    "marca": "Praat",
    "presentacion": "125 gr",
    "imagen": "/images/productos/marineras-clasicas-praat-125-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz914500wwtl0c0w6pj454",
    "nombre": "Marineras con Semillas",
    "marca": "Praat",
    "presentacion": "125 gr",
    "imagen": "/images/productos/marineras-con-semillas-praat-125-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz91c100x0tl0cryq85deg",
    "nombre": "Marineras con Queso",
    "marca": "Praat",
    "presentacion": "125 gr",
    "imagen": "/images/productos/marineras-con-queso-praat-125-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz91k400x4tl0czx9lmy8t",
    "nombre": "Galletas Chocolate",
    "marca": "Praat",
    "presentacion": "125 gr",
    "imagen": "/images/productos/galletas-chocolate-praat-125-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz91ru00x8tl0c51f0wnnh",
    "nombre": "Galletas Lima y Naranja",
    "marca": "Praat",
    "presentacion": "125 gr",
    "imagen": "/images/productos/galletas-lima-y-naranja-praat-125-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz925u00xgtl0cne6hp5wl",
    "nombre": "Galletas Leche condensada",
    "marca": "Praat",
    "presentacion": "125 gr",
    "imagen": "/images/productos/galletas-leche-condensada-praat-125-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz92nq00xstl0c8t1b3k8u",
    "nombre": "Galletas Rellenas de Frambuesa",
    "marca": "Praat",
    "presentacion": "85 gr",
    "imagen": "/images/productos/galletas-rellenas-de-frambuesa-praat-85-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz92ch00xktl0c6tga46pq",
    "nombre": "Galletas Rellenas de Lima",
    "marca": "Praat",
    "presentacion": "85 gr",
    "imagen": "/images/productos/galletas-rellenas-de-lima-praat-85-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz92i200xotl0czbnekcq2",
    "nombre": "Galletas Rellenas de Avellana",
    "marca": "Praat",
    "presentacion": "85 gr",
    "imagen": "/images/productos/galletas-rellenas-de-avellana-praat-85-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmmkydfh400lvl30c6jjrdy7t",
    "nombre": "Galletas Rellenas de Chocolate",
    "marca": "Praat",
    "presentacion": "85 gr",
    "imagen": "/images/productos/galletas-rellenas-de-chocolate-praat-85-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz93i500yctl0c9735puj7",
    "nombre": "Galletas Aventura de Vainilla con Frutos Rojos",
    "marca": "Praat",
    "presentacion": "85 gr",
    "imagen": "/images/productos/galletas-aventura-de-vainilla-con-frutos-rojos-praat-85-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz93cg00y8tl0cnuyn7mwe",
    "nombre": "Galletas Aventura de Chocolate con Frutos Rojos",
    "marca": "Praat",
    "presentacion": "85 gr",
    "imagen": "/images/productos/galletas-aventura-de-chocolate-con-frutos-rojos-praat-85-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz931500y0tl0czcr3nsa3",
    "nombre": "Galletas Aventura de Chocolate",
    "marca": "Praat",
    "presentacion": "85 gr",
    "imagen": "/images/productos/galletas-aventura-de-chocolate-praat-85-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz936q00y4tl0cft2jcrgy",
    "nombre": "Galletas Aventura de Chocolate Blanco",
    "marca": "Praat",
    "presentacion": "85 gr",
    "imagen": "/images/productos/galletas-aventura-de-chocolate-blanco-praat-85-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz92t600xwtl0cn6n01mlm",
    "nombre": "Galletas Aventura de Vainilla",
    "marca": "Praat",
    "presentacion": "85 gr",
    "imagen": "/images/productos/galletas-aventura-de-vainilla-praat-85-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz97e3010stl0cpbq0madh",
    "nombre": "Galleta redondas de Arroz Con Sal",
    "marca": "Arrozen",
    "presentacion": null,
    "imagen": "/images/productos/galleta-redondas-de-arroz-con-sal-arrozen.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz97k7010wtl0cqs8aauye",
    "nombre": "Galleta redondas de Arroz Sin Sal",
    "marca": "Arrozen",
    "presentacion": null,
    "imagen": "/images/productos/galleta-redondas-de-arroz-sin-sal-arrozen.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz97p40110tl0c1eba6mrc",
    "nombre": "Galleta redondas de Arroz Dulce",
    "marca": "Arrozen",
    "presentacion": null,
    "imagen": "/images/productos/galleta-redondas-de-arroz-dulce-arrozen.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz97w30114tl0cvczthys9",
    "nombre": "Galleta cuadradas de Arroz Con Sal",
    "marca": "Arrozen",
    "presentacion": null,
    "imagen": "/images/productos/galleta-cuadradas-de-arroz-con-sal-arrozen.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz983c0118tl0c2kri9whm",
    "nombre": "Galleta cuadradas de Arroz Sin Sal",
    "marca": "Arrozen",
    "presentacion": null,
    "imagen": "/images/productos/galleta-cuadradas-de-arroz-sin-sal-arrozen.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz988s011ctl0c1xzwlajg",
    "nombre": "Galleta cuadradas de Arroz Dulce",
    "marca": "Arrozen",
    "presentacion": null,
    "imagen": "/images/productos/galleta-cuadradas-de-arroz-dulce-arrozen.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz7zw0009wtl0cbxpsdj89",
    "nombre": "Galletas Pepas de Membrillo",
    "marca": "Natuzen",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-pepas-de-membrillo-natuzen-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz9at00134tl0c8uvycx24",
    "nombre": "Galletas con Chips de Chocolate",
    "marca": "Natuzen",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-con-chips-de-chocolate-natuzen-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz9ang0130tl0c5vxlxyg0",
    "nombre": "Bizcochos de Grasa",
    "marca": "Natuzen",
    "presentacion": "200 gr",
    "imagen": "/images/productos/bizcochos-de-grasa-natuzen-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz9ahj012wtl0c9jrxfqc4",
    "nombre": "Galletas Cuadraditas de Vainilla",
    "marca": "Natuzen",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-cuadraditas-de-vainilla-natuzen-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz9ab8012stl0c37rr6ysh",
    "nombre": "Galletas Rueditas de Chocolate",
    "marca": "Natuzen",
    "presentacion": "200 gr",
    "imagen": "/images/productos/galletas-rueditas-de-chocolate-natuzen-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz9a5v012otl0ccz3w35et",
    "nombre": "Bastón de Limón",
    "marca": "Natuzen",
    "presentacion": "200 gr",
    "imagen": "/images/productos/baston-de-limon-natuzen-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz99zv012ktl0ccrzv3o80",
    "nombre": "Bastón de Coco",
    "marca": "Natuzen",
    "presentacion": "200 gr",
    "imagen": "/images/productos/baston-de-coco-natuzen-200-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz99jb0128tl0ci95dekt3",
    "nombre": "Bizcocho de Queso",
    "marca": "Natuzen",
    "presentacion": "180 gr",
    "imagen": "/images/productos/bizcocho-de-queso-natuzen-180-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz99ui012gtl0cj6qn142q",
    "nombre": "Galletas Cuadradas Chocolate",
    "marca": "Natuzen",
    "presentacion": "110 gr",
    "imagen": "/images/productos/galletas-cuadradas-chocolate-natuzen-110-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz99o0012ctl0cm2z7e07x",
    "nombre": "Galletas Cuadradas Coco",
    "marca": "Natuzen",
    "presentacion": "110 gr",
    "imagen": "/images/productos/galletas-cuadradas-coco-natuzen-110-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz98lh011ktl0c4i6rrrbl",
    "nombre": "Galletas Cuadradas Chocolate intenso",
    "marca": "Natuzen",
    "presentacion": "110 gr",
    "imagen": "/images/productos/galletas-cuadradas-chocolate-intenso-natuzen-110-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz9b9p013gtl0cjgyhrt5g",
    "nombre": "Cookies sabor Chocolate",
    "marca": "Natuzen",
    "presentacion": "130 gr",
    "imagen": "/images/productos/cookies-sabor-chocolate-natuzen-130-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz9cv7014gtl0cn1tzxfek",
    "nombre": "Cookies sabor Limón",
    "marca": "Natuzen",
    "presentacion": "130 gr",
    "imagen": "/images/productos/cookies-sabor-limon-natuzen-130-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz9cpb014ctl0cee2md9ln",
    "nombre": "Cookies sabor Naranja",
    "marca": "Natuzen",
    "presentacion": "130 gr",
    "imagen": "/images/productos/cookies-sabor-naranja-natuzen-130-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz9cin0148tl0czehd45id",
    "nombre": "Cookies sabor Miti Miti",
    "marca": "Natuzen",
    "presentacion": "130 gr",
    "imagen": "/images/productos/cookies-sabor-miti-miti-natuzen-130-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz9c5f0140tl0cbo512wp4",
    "nombre": "Cookies sabor Nevaditas",
    "marca": "Natuzen",
    "presentacion": "130 gr",
    "imagen": "/images/productos/cookies-sabor-nevaditas-natuzen-130-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz9cbr0144tl0cwap4kz0r",
    "nombre": "Cookies sabor Vainilla",
    "marca": "Natuzen",
    "presentacion": "130 gr",
    "imagen": "/images/productos/cookies-sabor-vainilla-natuzen-130-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmrj7ske200hzru0d2ifv0w3w",
    "nombre": "Crackers Multicereal",
    "marca": "Lenny’s",
    "presentacion": "100 gr",
    "imagen": "/images/productos/crackers-multicereal-lenny-s-100-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmrj7pm9s00hnru0dccbzefvk",
    "nombre": "Crackers Sal Marina",
    "marca": "Lenny’s",
    "presentacion": "100 gr",
    "imagen": "/images/productos/crackers-sal-marina-lenny-s-100-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmrj7r45r00htru0dtkjlqpvt",
    "nombre": "Crackers Sesamo Negro",
    "marca": "Lenny’s",
    "presentacion": "100 gr",
    "imagen": "/images/productos/crackers-sesamo-negro-lenny-s-100-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmrjhzzmp00k4ru0d45fhdk2s",
    "nombre": "Galleta Bañada de Chocolate rellena de Lima",
    "marca": "Praat",
    "presentacion": "120 gr",
    "imagen": "/images/productos/galleta-banada-de-chocolate-rellena-de-lima-praat-120-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "b32cadf3-ae77-4923-90d7-84d2c61be74b",
    "nombre": "Galleta Chips de chocolate",
    "marca": "Praat",
    "presentacion": "150 gr",
    "imagen": "/images/productos/galleta-chips-de-chocolate-praat-150-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmt09rl7501erru0d1spote2d",
    "nombre": "Galletas de Arándanos y Semilla de Chía",
    "marca": "Franks",
    "presentacion": "130 gr",
    "imagen": "/images/productos/galletas-de-arandanos-y-semilla-de-chia-franks-130-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "43aec37c-0d14-4acd-9676-db796ed663fa",
    "nombre": "Galletas Minicrackers clásica",
    "marca": "Kapac",
    "presentacion": "120 gr",
    "imagen": "/images/productos/galletas-minicrackers-clasica-kapac-120-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "f602d668-1de3-4650-b990-9822a7eaa87a",
    "nombre": "Galletas Minicrackers con semillas",
    "marca": "Kapac",
    "presentacion": "120 gr",
    "imagen": "/images/productos/galletas-minicrackers-con-semillas-kapac-120-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmrjhxs6c00jyru0dfi7r0cgh",
    "nombre": "Galletas Rellena de Chocolate y Vainilla",
    "marca": "Praat",
    "presentacion": "90 gr",
    "imagen": "/images/productos/galletas-rellena-de-chocolate-y-vainilla-praat-90-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmrjhwcit00jsru0d9xs03iww",
    "nombre": "Galletas Rellenas de Vainilla",
    "marca": "Praat",
    "presentacion": "90 gr",
    "imagen": "/images/productos/galletas-rellenas-de-vainilla-praat-90-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "627e959a-d5d9-42c8-aa72-a02b57f2fe9c",
    "nombre": "Galletas Surtidas Alegría",
    "marca": "Praat",
    "presentacion": "180 gr",
    "imagen": "/images/productos/galletas-surtidas-alegria-praat-180-gr.webp",
    "categoria": "Galletas"
  },
  {
    "id": "cmhhz89an00fctl0cerzr051r",
    "nombre": "Premezcla Pan",
    "marca": "Delicel",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-pan-delicel-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8c8400h4tl0cgy38cznr",
    "nombre": "Premezcla Pizza",
    "marca": "Delicel",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-pizza-delicel-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8e2500i8tl0ctwu36w45",
    "nombre": "Premezcla Bizcochuelo de Chocolate",
    "marca": "Delicel",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-bizcochuelo-de-chocolate-delicel-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz893n00f8tl0cmwn18ft2",
    "nombre": "Premezcla Bizcochuelo de Vainilla",
    "marca": "Delicel",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-bizcochuelo-de-vainilla-delicel-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmmksphwq00kul30cc1ucogue",
    "nombre": "Premezcla Bizcochuelo de Naranja",
    "marca": "Delicel",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-bizcochuelo-de-naranja-delicel-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz88xn00f4tl0cw16rx5lo",
    "nombre": "Premezcla Panaderia y Reposteria",
    "marca": "Delicel",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-panaderia-y-reposteria-delicel-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8dvw00i4tl0crem7wj15",
    "nombre": "Premezcla Pan Integral",
    "marca": "Delicel",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-pan-integral-delicel-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz88r000f0tl0cqcsf6a12",
    "nombre": "Premezcla Ñoquis",
    "marca": "Delicel",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-noquis-delicel-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "2201813b-10d5-4250-916f-e902dd75c8e8",
    "nombre": "Premezcla Chipa",
    "marca": "Delicel",
    "presentacion": "350 gr",
    "imagen": "/images/productos/premezcla-chipa-delicel-350-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8akp00g4tl0cag9bq16c",
    "nombre": "Premezcla Roja panaderia y confiteria",
    "marca": "Santa María",
    "presentacion": "1 kg",
    "imagen": "/images/productos/premezcla-roja-panaderia-y-confiteria-santa-maria-1-kg.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8ae000g0tl0cy1uvdql2",
    "nombre": "Premezcla Verde panaderia y confiteria",
    "marca": "Santa María",
    "presentacion": "1 kg",
    "imagen": "/images/productos/premezcla-verde-panaderia-y-confiteria-santa-maria-1-kg.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz7zox009stl0cdtphxa0e",
    "nombre": "Premezcla Panaderia y Reposteria",
    "marca": "Kapac",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-panaderia-y-reposteria-kapac-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8xop00uktl0caizt93m3",
    "nombre": "Premezcla Panaderia y Reposteria",
    "marca": "Dimax",
    "presentacion": "1 kg",
    "imagen": "/images/productos/premezcla-panaderia-y-reposteria-dimax-1-kg.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8xtb00uotl0cc958shuc",
    "nombre": "Premezcla Panaderia y Reposteria",
    "marca": "Dimax",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-panaderia-y-reposteria-dimax-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8xix00ugtl0cbj77nefv",
    "nombre": "Premezcla Harina de Arroz",
    "marca": "Dimax",
    "presentacion": "1 kg",
    "imagen": "/images/productos/premezcla-harina-de-arroz-dimax-1-kg.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8dp300i0tl0cuobso3uu",
    "nombre": "Premezcla Harina de Arroz",
    "marca": "Dimax",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-harina-de-arroz-dimax-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8xc600uctl0cj5wc8vg3",
    "nombre": "Premezcla Almidón de Maíz",
    "marca": "Dimax",
    "presentacion": "1 kg",
    "imagen": "/images/productos/premezcla-almidon-de-maiz-dimax-1-kg.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8x7d00u8tl0cd5nuj4gx",
    "nombre": "Premezcla Almidón de Maíz",
    "marca": "Dimax",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-almidon-de-maiz-dimax-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8x0q00u4tl0cbapmpa6f",
    "nombre": "Premezcla Fécula de Mandioca",
    "marca": "Dimax",
    "presentacion": "1 kg",
    "imagen": "/images/productos/premezcla-fecula-de-mandioca-dimax-1-kg.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz7zi2009otl0ciajdsw8n",
    "nombre": "Premezcla Fécula de Mandioca",
    "marca": "Dimax",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-fecula-de-mandioca-dimax-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8zcj00vstl0csu6coqc8",
    "nombre": "Premezcla Panaderia y Reposteria",
    "marca": "Amadda",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-panaderia-y-reposteria-amadda-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz99cs0124tl0cu0ppxksa",
    "nombre": "Premezcla Panaderia y Reposteria",
    "marca": "Natuzen",
    "presentacion": "450 gr",
    "imagen": "/images/productos/premezcla-panaderia-y-reposteria-natuzen-450-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz998f0120tl0cyginkc03",
    "nombre": "Premezcla Panaderia y Reposteria",
    "marca": "Natuzen",
    "presentacion": "1 kg",
    "imagen": "/images/productos/premezcla-panaderia-y-reposteria-natuzen-1-kg.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz98x3011stl0cmuksb62x",
    "nombre": "Premezcla para Bizcochuelo de Vainilla",
    "marca": "Natuzen",
    "presentacion": "450 gr",
    "imagen": "/images/productos/premezcla-para-bizcochuelo-de-vainilla-natuzen-450-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz9930011wtl0cyjpllr15",
    "nombre": "Premezcla para Bizcochuelo de Chocolate",
    "marca": "Natuzen",
    "presentacion": "450 gr",
    "imagen": "/images/productos/premezcla-para-bizcochuelo-de-chocolate-natuzen-450-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz7zbq009ktl0ckp0xvkq6",
    "nombre": "Premezcla para Pan",
    "marca": "Natuzen",
    "presentacion": "450 gr",
    "imagen": "/images/productos/premezcla-para-pan-natuzen-450-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz98rl011otl0cxlho3w2g",
    "nombre": "Premezcla para Pizza",
    "marca": "Natuzen",
    "presentacion": "450 gr",
    "imagen": "/images/productos/premezcla-para-pizza-natuzen-450-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz9bym013wtl0c9gj7fygm",
    "nombre": "Premezcla",
    "marca": "Onza de Oro",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-onza-de-oro-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz9brr013stl0czy6bhyc4",
    "nombre": "Harina de Mandioca",
    "marca": "Onza de Oro",
    "presentacion": "500 gr",
    "imagen": "/images/productos/harina-de-mandioca-onza-de-oro-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz9blg013otl0cgnqdyiqu",
    "nombre": "Almidón de Maíz",
    "marca": "Onza de Oro",
    "presentacion": "500 gr",
    "imagen": "/images/productos/almidon-de-maiz-onza-de-oro-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz8di300hwtl0c2jsocmxg",
    "nombre": "Premezcla Panadería y Reposteria",
    "marca": "Delicel",
    "presentacion": "5 kg",
    "imagen": "/images/productos/premezcla-panaderia-y-reposteria-delicel-5-kg.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "3c8be0c5-1c46-4250-8db6-3718281da699",
    "nombre": "Premezcla Bizcochuelo de Chocolate",
    "marca": "Doña Pacha",
    "presentacion": "350 gr",
    "imagen": "/images/productos/premezcla-bizcochuelo-de-chocolate-dona-pacha-350-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "b66f0207-1c97-453b-a4b5-c53a104f5bc5",
    "nombre": "Premezcla Bizcochuelo de Vainilla",
    "marca": "Doña Pacha",
    "presentacion": "350 gr",
    "imagen": "/images/productos/premezcla-bizcochuelo-de-vainilla-dona-pacha-350-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "eb82c999-a725-410d-81a1-07df7b73ee75",
    "nombre": "Premezcla Pan Dulce",
    "marca": "Doña Pacha",
    "presentacion": "380 gr",
    "imagen": "/images/productos/premezcla-pan-dulce-dona-pacha-380-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "976682b0-4bea-49fa-9c50-25de92694212",
    "nombre": "Premezcla para Brownie",
    "marca": "Doña Pacha",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-para-brownie-dona-pacha-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "40f2657f-fd97-49ec-85ae-4886736f9409",
    "nombre": "Premezcla para Chipa",
    "marca": "Doña Pacha",
    "presentacion": "400 gr",
    "imagen": "/images/productos/premezcla-para-chipa-dona-pacha-400-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "76c1b228-6ef6-4962-b833-a56a290272f1",
    "nombre": "Premezcla para Pizza",
    "marca": "Doña Pacha",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-para-pizza-dona-pacha-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "6218f08d-e33c-472c-8fe0-16c513a1e3f1",
    "nombre": "Premezcla Universal",
    "marca": "Doña Pacha",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-universal-dona-pacha-500-gr.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "ee785f8e-57dc-4777-b412-2292023a9ffd",
    "nombre": "Premezcla Universal",
    "marca": "Doña Pacha",
    "presentacion": "10 kg",
    "imagen": "/images/productos/premezcla-universal-dona-pacha-10-kg.webp",
    "categoria": "Harinas y Premezclas"
  },
  {
    "id": "cmhhz82i400bgtl0cxxok3dtq",
    "nombre": "Nachos Clásicos",
    "marca": "Risky Dit",
    "presentacion": "90 gr",
    "imagen": "/images/productos/nachos-clasicos-risky-dit-90-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz82on00bktl0c78fx0y6i",
    "nombre": "Nachos sabor Cheddar",
    "marca": "Risky Dit",
    "presentacion": "90 gr",
    "imagen": "/images/productos/nachos-sabor-cheddar-risky-dit-90-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz82wj00botl0cvbn95x10",
    "nombre": "Nachos sabor Picante",
    "marca": "Risky Dit",
    "presentacion": "90 gr",
    "imagen": "/images/productos/nachos-sabor-picante-risky-dit-90-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmmmcor37000eup0db69mekkr",
    "nombre": "Snack sabor Asado criollo",
    "marca": "Praat",
    "presentacion": "55 gr",
    "imagen": "/images/productos/snack-sabor-asado-criollo-praat-55-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmmmcpm7a000kup0drj3cod5z",
    "nombre": "Snack sabor Barbacoa y Ketchup",
    "marca": "Praat",
    "presentacion": "55 gr",
    "imagen": "/images/productos/snack-sabor-barbacoa-y-ketchup-praat-55-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmmmcqctr000qup0dcv9a7y0z",
    "nombre": "Snack sabor Fugazzeta",
    "marca": "Praat",
    "presentacion": "55 gr",
    "imagen": "/images/productos/snack-sabor-fugazzeta-praat-55-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmndfsinh00enoy0dcq7r2d2i",
    "nombre": "Snack proteico sabor Chocolate",
    "marca": "Five Food",
    "presentacion": "40 gr",
    "imagen": "/images/productos/snack-proteico-sabor-chocolate-five-food-40-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmndfox5s00eeoy0d1qhzdo2n",
    "nombre": "Snack proteico sabor Queso",
    "marca": "Five Food",
    "presentacion": "40 gr",
    "imagen": "/images/productos/snack-proteico-sabor-queso-five-food-40-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8jtl00lstl0ctf95fda3",
    "nombre": "Snack sabor Queso",
    "marca": "Smams",
    "presentacion": "80 gr",
    "imagen": "/images/productos/snack-sabor-queso-smams-80-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8k1500lwtl0cx45m8epo",
    "nombre": "Snack sabor Jamón",
    "marca": "Smams",
    "presentacion": "80 gr",
    "imagen": "/images/productos/snack-sabor-jamon-smams-80-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8khu00m8tl0cpr6w77nv",
    "nombre": "Bolita de Chocolate",
    "marca": "Smams",
    "presentacion": "150 gr",
    "imagen": "/images/productos/bolita-de-chocolate-smams-150-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8lnh00n0tl0cc6vsoyy8",
    "nombre": "Daditos de arroz sabor Frutilla",
    "marca": "Lulemuu",
    "presentacion": "120 gr",
    "imagen": "/images/productos/daditos-de-arroz-sabor-frutilla-lulemuu-120-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8lsv00n4tl0cy8vleez5",
    "nombre": "Daditos de arroz sabor Maní",
    "marca": "Lulemuu",
    "presentacion": "120 gr",
    "imagen": "/images/productos/daditos-de-arroz-sabor-mani-lulemuu-120-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8mfa00nktl0cxb04wawx",
    "nombre": "Papas fritas clásicas",
    "marca": "Julicroc",
    "presentacion": "70 gr",
    "imagen": "/images/productos/papas-fritas-clasicas-julicroc-70-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8mkb00notl0ch7joor1x",
    "nombre": "Papas fritas clásicas",
    "marca": "Julicroc",
    "presentacion": "160 gr",
    "imagen": "/images/productos/papas-fritas-clasicas-julicroc-160-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8mr900nstl0ctcd1ail9",
    "nombre": "Papas fritas clásicas",
    "marca": "Julicroc",
    "presentacion": "250 gr",
    "imagen": "/images/productos/papas-fritas-clasicas-julicroc-250-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8myk00nwtl0cq1wp41lw",
    "nombre": "Papas fritas Corte Americano",
    "marca": "Julicroc",
    "presentacion": "80 gr",
    "imagen": "/images/productos/papas-fritas-corte-americano-julicroc-80-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8n4900o0tl0cnvw9psfs",
    "nombre": "Papas fritas Corte Americano",
    "marca": "Julicroc",
    "presentacion": "270 gr",
    "imagen": "/images/productos/papas-fritas-corte-americano-julicroc-270-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8nbx00o4tl0cqqkn29og",
    "nombre": "Papas fritas sabor Asado",
    "marca": "Julicroc",
    "presentacion": "70 gr",
    "imagen": "/images/productos/papas-fritas-sabor-asado-julicroc-70-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8niv00o8tl0cd1h0tjp0",
    "nombre": "Papas fritas sabor Crema y Cibouelle",
    "marca": "Julicroc",
    "presentacion": "70 gr",
    "imagen": "/images/productos/papas-fritas-sabor-crema-y-cibouelle-julicroc-70-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8nqf00octl0cysplwm68",
    "nombre": "Papas fritas sabor Cheddar",
    "marca": "Julicroc",
    "presentacion": "70 gr",
    "imagen": "/images/productos/papas-fritas-sabor-cheddar-julicroc-70-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8nwx00ogtl0c4c8d4897",
    "nombre": "Papas fritas sabor Ketchup",
    "marca": "Julicroc",
    "presentacion": "70 gr",
    "imagen": "/images/productos/papas-fritas-sabor-ketchup-julicroc-70-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmqx0kycl003wru0dyo1jcsyi",
    "nombre": "Chiz Bols Sabor Queso",
    "marca": "Julicroc",
    "presentacion": "90 gr",
    "imagen": "/images/productos/chiz-bols-sabor-queso-julicroc-90-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8ohy00ostl0cf7l10swu",
    "nombre": "Papas fritas Pay",
    "marca": "Julicroc",
    "presentacion": "100 gr",
    "imagen": "/images/productos/papas-fritas-pay-julicroc-100-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8oy200p0tl0c543hp7n8",
    "nombre": "Mandioca fritas",
    "marca": "Julicroc",
    "presentacion": "90 gr",
    "imagen": "/images/productos/mandioca-fritas-julicroc-90-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8qca00pstl0cjd2yemf4",
    "nombre": "Mixcroc",
    "marca": "Julicroc",
    "presentacion": "45 gr",
    "imagen": "/images/productos/mixcroc-julicroc-45-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8qhe00pwtl0cny06sfpm",
    "nombre": "Mixcroc",
    "marca": "Julicroc",
    "presentacion": "180 gr",
    "imagen": "/images/productos/mixcroc-julicroc-180-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8qof00q0tl0ctq4q2qdr",
    "nombre": "Palito de maíz",
    "marca": "Julicroc",
    "presentacion": "65 gr",
    "imagen": "/images/productos/palito-de-maiz-julicroc-65-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8qtm00q4tl0cmhp634tw",
    "nombre": "Palito de maíz",
    "marca": "Julicroc",
    "presentacion": "180 gr",
    "imagen": "/images/productos/palito-de-maiz-julicroc-180-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8tw500s0tl0cemp76v12",
    "nombre": "Palitos Salados",
    "marca": "Dimax",
    "presentacion": "250 gr",
    "imagen": "/images/productos/palitos-salados-dimax-250-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8u3100s4tl0cwh36hvmx",
    "nombre": "Copos de Maíz",
    "marca": "Patagonia Grains",
    "presentacion": "100 gr",
    "imagen": "/images/productos/copos-de-maiz-patagonia-grains-100-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz8ub000s8tl0cn74zsmkx",
    "nombre": "Copos de Maíz azucarados",
    "marca": "Patagonia Grains",
    "presentacion": "100 gr",
    "imagen": "/images/productos/copos-de-maiz-azucarados-patagonia-grains-100-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz94qs00z4tl0ch72rdkmu",
    "nombre": "Arito Frutal",
    "marca": "Nani",
    "presentacion": "130 gr",
    "imagen": "/images/productos/arito-frutal-nani-130-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz94yb00z8tl0ciuo70pay",
    "nombre": "Copo de Maíz",
    "marca": "Nani",
    "presentacion": "130 gr",
    "imagen": "/images/productos/copo-de-maiz-nani-130-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmrj7xp1i00ihru0ddcb76kjc",
    "nombre": "Crunchy Corn Mostaza y Miel",
    "marca": "Lenny’s",
    "presentacion": "35 gr",
    "imagen": "/images/productos/crunchy-corn-mostaza-y-miel-lenny-s-35-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmrj7v52q00i5ru0d9xrxpbs1",
    "nombre": "Crunchy Corn Picante",
    "marca": "Lenny’s",
    "presentacion": "35 gr",
    "imagen": "/images/productos/crunchy-corn-picante-lenny-s-35-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmrj7wjsi00ibru0dt4rpra08",
    "nombre": "Crunchy Corn Sal Marina",
    "marca": "Lenny’s",
    "presentacion": "35 gr",
    "imagen": "/images/productos/crunchy-corn-sal-marina-lenny-s-35-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "9f8c0c76-377b-490c-bc0c-7872f0ed5319",
    "nombre": "Pita Chips de Queso crema y Cebolla",
    "marca": "Lenny’s",
    "presentacion": "150 gr",
    "imagen": "/images/productos/pita-chips-de-queso-crema-y-cebolla-lenny-s-150-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "a1ab1fe6-f1db-4ae1-9fbe-7fd4da28a077",
    "nombre": "Pita Chips de Sal Marina",
    "marca": "Lenny’s",
    "presentacion": "150 gr",
    "imagen": "/images/productos/pita-chips-de-sal-marina-lenny-s-150-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "53378a19-b041-446c-adc5-1b617ee3bd1b",
    "nombre": "Pita Chips de Zapallo",
    "marca": "Lenny’s",
    "presentacion": "150 gr",
    "imagen": "/images/productos/pita-chips-de-zapallo-lenny-s-150-gr.webp",
    "categoria": "Snacks"
  },
  {
    "id": "cmhhz83gc00c0tl0c7dona1yy",
    "nombre": "Pasta Fusili Maíz",
    "marca": "Wakas",
    "presentacion": "300 gr",
    "imagen": "/images/productos/pasta-fusili-maiz-wakas-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz802f00a0tl0cab3xmbol",
    "nombre": "Pasta Fusili Amaranto",
    "marca": "Wakas",
    "presentacion": "300 gr",
    "imagen": "/images/productos/pasta-fusili-amaranto-wakas-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz83n400c4tl0cqzsu04p5",
    "nombre": "Pasta Fusili Quinoa",
    "marca": "Wakas",
    "presentacion": "300 gr",
    "imagen": "/images/productos/pasta-fusili-quinoa-wakas-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz83us00c8tl0c0rzc7ahd",
    "nombre": "Pasta Fusili Chia",
    "marca": "Wakas",
    "presentacion": "300 gr",
    "imagen": "/images/productos/pasta-fusili-chia-wakas-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz841e00cctl0c9wfayuof",
    "nombre": "Pasta Fusili Kale",
    "marca": "Wakas",
    "presentacion": "300 gr",
    "imagen": "/images/productos/pasta-fusili-kale-wakas-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz847v00cgtl0cgbc2b18i",
    "nombre": "Pasta Penne Rigate Maíz",
    "marca": "Wakas",
    "presentacion": "300 gr",
    "imagen": "/images/productos/pasta-penne-rigate-maiz-wakas-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmme5yddd00hel30c8504d1lr",
    "nombre": "Pasta Penne Rigate Quinoa",
    "marca": "Wakas",
    "presentacion": "300 gr",
    "imagen": "/images/productos/pasta-penne-rigate-quinoa-wakas-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmme5yvpz00hhl30cblysu6ve",
    "nombre": "Pasta Penne Rigate Kale",
    "marca": "Wakas",
    "presentacion": "300 gr",
    "imagen": "/images/productos/pasta-penne-rigate-kale-wakas-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmm11tdg0005pl30c3fbdyvjd",
    "nombre": "Pasta Multicereal Spaghetti con Maíz",
    "marca": "Wakas",
    "presentacion": "400 gr",
    "imagen": "/images/productos/pasta-multicereal-spaghetti-con-maiz-wakas-400-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz85oe00dctl0ci2txhtfq",
    "nombre": "Fideos Fetuccini",
    "marca": "Blue Patna",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-fetuccini-blue-patna-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz85wj00dgtl0cv82c3gtp",
    "nombre": "Fideos Mostachole",
    "marca": "Blue Patna",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-mostachole-blue-patna-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz864s00dktl0clgixayyg",
    "nombre": "Fideos Spaghetti",
    "marca": "Blue Patna",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-spaghetti-blue-patna-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz86bq00dotl0ccvtldh7l",
    "nombre": "Fideos Tirabuzón",
    "marca": "Blue Patna",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-tirabuzon-blue-patna-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz86j400dstl0c5qbdrure",
    "nombre": "Fideos Dedalitos",
    "marca": "Blue Patna",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-dedalitos-blue-patna-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8shk00r4tl0cs2rbz7wa",
    "nombre": "Fideos de arroz Tradicional",
    "marca": "Soyarroz",
    "presentacion": "300 gr",
    "imagen": "/images/productos/fideos-de-arroz-tradicional-soyarroz-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8sqs00r8tl0cc23kvyrm",
    "nombre": "Fideos de arroz Maíz",
    "marca": "Soyarroz",
    "presentacion": "300 gr",
    "imagen": "/images/productos/fideos-de-arroz-maiz-soyarroz-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8sws00rctl0czjl4cd6e",
    "nombre": "Fideos de arroz Tradicional Fino",
    "marca": "Soyarroz",
    "presentacion": "300 gr",
    "imagen": "/images/productos/fideos-de-arroz-tradicional-fino-soyarroz-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8t2n00rgtl0c87trgupk",
    "nombre": "Fideos de arroz Espinaca",
    "marca": "Soyarroz",
    "presentacion": "300 gr",
    "imagen": "/images/productos/fideos-de-arroz-espinaca-soyarroz-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8t9g00rktl0ce33gkksi",
    "nombre": "Fideos de arroz Morrón",
    "marca": "Soyarroz",
    "presentacion": "300 gr",
    "imagen": "/images/productos/fideos-de-arroz-morron-soyarroz-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8tg600rotl0chniptzsl",
    "nombre": "Fideos de arroz Integral",
    "marca": "Soyarroz",
    "presentacion": "300 gr",
    "imagen": "/images/productos/fideos-de-arroz-integral-soyarroz-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8wjf00tstl0caqqr7krv",
    "nombre": "Fideos Cabello de Ángel",
    "marca": "Orox",
    "presentacion": "300 gr",
    "imagen": "/images/productos/fideos-cabello-de-angel-orox-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8woj00twtl0cb8utua0g",
    "nombre": "Fideos Spaghetti Tradicional",
    "marca": "Orox",
    "presentacion": "400 gr",
    "imagen": "/images/productos/fideos-spaghetti-tradicional-orox-400-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8wuy00u0tl0cp1pyhzm8",
    "nombre": "Fideos Spaghetti con Espinaca",
    "marca": "Orox",
    "presentacion": "400 gr",
    "imagen": "/images/productos/fideos-spaghetti-con-espinaca-orox-400-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8xyh00ustl0c3285ra66",
    "nombre": "Fideos Spaghetti con Morrón",
    "marca": "Orox",
    "presentacion": "400 gr",
    "imagen": "/images/productos/fideos-spaghetti-con-morron-orox-400-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8y3j00uwtl0c439cowll",
    "nombre": "Fideos Spaghetti Tradicional",
    "marca": "Orox",
    "presentacion": "200 gr",
    "imagen": "/images/productos/fideos-spaghetti-tradicional-orox-200-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8y7x00v0tl0c9omzmtv9",
    "nombre": "Fideos Spaghetti con Espinaca",
    "marca": "Orox",
    "presentacion": "200 gr",
    "imagen": "/images/productos/fideos-spaghetti-con-espinaca-orox-200-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8ydz00v4tl0c6i97gwk2",
    "nombre": "Fideos Spaghetti con Morrón",
    "marca": "Orox",
    "presentacion": "200 gr",
    "imagen": "/images/productos/fideos-spaghetti-con-morron-orox-200-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz90dn00wgtl0cfeqjtoos",
    "nombre": "Pasta Laminada al Huevo",
    "marca": "El Colono",
    "presentacion": "300 gr",
    "imagen": "/images/productos/pasta-laminada-al-huevo-el-colono-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz90jq00wktl0c0xg2x1d1",
    "nombre": "Pasta Laminada Espinaca",
    "marca": "El Colono",
    "presentacion": "300 gr",
    "imagen": "/images/productos/pasta-laminada-espinaca-el-colono-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz90pp00wotl0cz6uvp4k7",
    "nombre": "Pasta Laminada Morrón",
    "marca": "El Colono",
    "presentacion": "300 gr",
    "imagen": "/images/productos/pasta-laminada-morron-el-colono-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmp1w4y3d003xpj0dtzklr6rm",
    "nombre": "Tapas de Lasagna",
    "marca": "Doña Rosa",
    "presentacion": "180 gr",
    "imagen": "/images/productos/tapas-de-lasagna-dona-rosa-180-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz954b00zctl0cfytkbrz4",
    "nombre": "Fideos Caserito al Huevo",
    "marca": "Doña Rosa",
    "presentacion": "400 gr",
    "imagen": "/images/productos/fideos-caserito-al-huevo-dona-rosa-400-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz95aq00zgtl0clwu5xert",
    "nombre": "Fideos Caserito con Espinaca",
    "marca": "Doña Rosa",
    "presentacion": "400 gr",
    "imagen": "/images/productos/fideos-caserito-con-espinaca-dona-rosa-400-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz95fz00zktl0coyktuq83",
    "nombre": "Fideos Caserito con Morrón",
    "marca": "Doña Rosa",
    "presentacion": "400 gr",
    "imagen": "/images/productos/fideos-caserito-con-morron-dona-rosa-400-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz95ma00zotl0cc9c8pwuf",
    "nombre": "Fideos Caseritos Multivegetal",
    "marca": "Doña Rosa",
    "presentacion": "400 gr",
    "imagen": "/images/productos/fideos-caseritos-multivegetal-dona-rosa-400-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz95tc00zstl0cbv72i437",
    "nombre": "Fideos Coditos al Huevo",
    "marca": "Doña Rosa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-coditos-al-huevo-dona-rosa-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz95zw00zwtl0chtm3tjek",
    "nombre": "Fideos Fusili Multivegetal",
    "marca": "Doña Rosa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-fusili-multivegetal-dona-rosa-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz966u0100tl0cql6oznkt",
    "nombre": "Fideos Avioncitos al Huevo",
    "marca": "Doña Rosa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-avioncitos-al-huevo-dona-rosa-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8cr700hgtl0c1dxy5rb0",
    "nombre": "Fideos Dedalitos al Huevo",
    "marca": "Doña Rosa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-dedalitos-al-huevo-dona-rosa-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8cxv00hktl0cn3lcj3j2",
    "nombre": "Fideos Cabellos de Ángel",
    "marca": "Doña Rosa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-cabellos-de-angel-dona-rosa-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz96cy0104tl0cbug6jxri",
    "nombre": "Fideos Penne Rigatti",
    "marca": "Doña Rosa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-penne-rigatti-dona-rosa-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz96if0108tl0c92esj0jg",
    "nombre": "Fideos Moñitos al Huevo",
    "marca": "Doña Rosa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-monitos-al-huevo-dona-rosa-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8d3v00hotl0cri46s9he",
    "nombre": "Fideos Moñitos Multivegetales",
    "marca": "Doña Rosa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-monitos-multivegetales-dona-rosa-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz96or010ctl0cwzhjkwh1",
    "nombre": "Fideos Rigatoni al Huevo",
    "marca": "Doña Rosa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-rigatoni-al-huevo-dona-rosa-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz96ub010gtl0climzur5i",
    "nombre": "Ñoquis al Huevo",
    "marca": "Doña Rosa",
    "presentacion": "400 gr",
    "imagen": "/images/productos/noquis-al-huevo-dona-rosa-400-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz9719010ktl0c26w15gid",
    "nombre": "Fideos Municiones al Huevo",
    "marca": "Doña Rosa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-municiones-al-huevo-dona-rosa-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz977w010otl0c2uig8fpx",
    "nombre": "Fideos Fusili al Huevo",
    "marca": "Doña Rosa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/fideos-fusili-al-huevo-dona-rosa-500-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "3978a3c4-cbb6-4e1a-8be0-bca15cbe0825",
    "nombre": "Fideos Coditos Lentejas",
    "marca": "Tratenfu",
    "presentacion": "250 gr",
    "imagen": "/images/productos/fideos-coditos-lentejas-tratenfu-250-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmlshkoe900ounx0crq4ugqh5",
    "nombre": "Fideos Mostacholes Espinaca",
    "marca": "Nani",
    "presentacion": null,
    "imagen": "/images/productos/fideos-mostacholes-espinaca-nani.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmlshlp5b00p4nx0co8ivhijr",
    "nombre": "Fideos Mostacholes Huevo",
    "marca": "Nani",
    "presentacion": null,
    "imagen": "/images/productos/fideos-mostacholes-huevo-nani.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmlshm4bz00p9nx0cr575ichw",
    "nombre": "Fideos Mostacholes Maíz",
    "marca": "Nani",
    "presentacion": null,
    "imagen": "/images/productos/fideos-mostacholes-maiz-nani.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "ce482e37-2de2-42ba-8033-4ea9568ed02c",
    "nombre": "Fideos Mostacholes Maíz",
    "marca": "Tratenfu",
    "presentacion": "250 gr",
    "imagen": "/images/productos/fideos-mostacholes-maiz-tratenfu-250-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmlshl98800oznx0cmr4r060k",
    "nombre": "Fideos Mostacholes Morrón",
    "marca": "Nani",
    "presentacion": null,
    "imagen": "/images/productos/fideos-mostacholes-morron-nani.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmlshk2cq00opnx0c9rkiwm27",
    "nombre": "Fideos Mostacholes Natural",
    "marca": "Nani",
    "presentacion": null,
    "imagen": "/images/productos/fideos-mostacholes-natural-nani.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "2b8ab0d6-6721-4cf9-871a-1e2fff528442",
    "nombre": "Fideos Tallarín",
    "marca": "Smams",
    "presentacion": "300 gr",
    "imagen": "/images/productos/fideos-tallarin-smams-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "9e3e8c3c-83a2-427f-a9dd-e9759e55b4cc",
    "nombre": "Fideos Tirabuzón Quinoa",
    "marca": "Tratenfu",
    "presentacion": "250 gr",
    "imagen": "/images/productos/fideos-tirabuzon-quinoa-tratenfu-250-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "75ca9afc-6b80-4239-9b63-05b74fb31f8a",
    "nombre": "Fideos Tirabuzón",
    "marca": "Smams",
    "presentacion": "300 gr",
    "imagen": "/images/productos/fideos-tirabuzon-smams-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmml04an200qhl30czqw17cr4",
    "nombre": "Tirabuzón Espinaca",
    "marca": "El Colono",
    "presentacion": "300 gr",
    "imagen": "/images/productos/tirabuzon-espinaca-el-colono-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmml038s900qbl30creabb7md",
    "nombre": "Tirabuzón Huevo",
    "marca": "El Colono",
    "presentacion": "300 gr",
    "imagen": "/images/productos/tirabuzon-huevo-el-colono-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmml04vse00qml30czsvy44qb",
    "nombre": "Tirabuzón Morrón",
    "marca": "El Colono",
    "presentacion": "300 gr",
    "imagen": "/images/productos/tirabuzon-morron-el-colono-300-gr.webp",
    "categoria": "Fideos y Pastas"
  },
  {
    "id": "cmhhz8vxu00tctl0cr11pwm96",
    "nombre": "Alfajor de Frutos del Bosque",
    "marca": "Franks",
    "presentacion": null,
    "imagen": "/images/productos/alfajor-de-frutos-del-bosque-franks.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmhhz8vqo00t8tl0clv6491jx",
    "nombre": "Alfajor de Chocolate",
    "marca": "Franks",
    "presentacion": null,
    "imagen": "/images/productos/alfajor-de-chocolate-franks.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmhhz8vkn00t4tl0cneozu7oj",
    "nombre": "Alfajor Mousse de Limón",
    "marca": "Franks",
    "presentacion": null,
    "imagen": "/images/productos/alfajor-mousse-de-limon-franks.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmmkylwor00m3l30cgpj0zts0",
    "nombre": "Alfajor Mousse de Frutilla",
    "marca": "Franks",
    "presentacion": null,
    "imagen": "/images/productos/alfajor-mousse-de-frutilla-franks.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmqwzv71n0035ru0doo8kkion",
    "nombre": "Alfajor de Maní",
    "marca": "Franks",
    "presentacion": null,
    "imagen": "/images/productos/alfajor-de-mani-franks.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmhhz8z1b00vktl0c5lxw2uxk",
    "nombre": "Alfajor Blanco",
    "marca": "Amadda",
    "presentacion": null,
    "imagen": "/images/productos/alfajor-blanco-amadda.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmhhz8yve00vgtl0cbo0b61wj",
    "nombre": "Alfajor Merengue",
    "marca": "Amadda",
    "presentacion": null,
    "imagen": "/images/productos/alfajor-merengue-amadda.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmhhz8clb00hctl0cauqki74r",
    "nombre": "Alfajor Negro",
    "marca": "Amadda",
    "presentacion": null,
    "imagen": "/images/productos/alfajor-negro-amadda.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmhhz81cn00astl0c99y98xge",
    "nombre": "Alfajor surtido",
    "marca": "Banda Naranja",
    "presentacion": "18 u",
    "imagen": "/images/productos/alfajor-surtido-banda-naranja-18-u.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmhhz81ht00awtl0cpp90o68c",
    "nombre": "Alfajor surtido Diet",
    "marca": "Banda Naranja",
    "presentacion": "18 u",
    "imagen": "/images/productos/alfajor-surtido-diet-banda-naranja-18-u.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmhhz81ua00b4tl0crru8dmqi",
    "nombre": "Alfajor surtido Diabético",
    "marca": "Gran Valle",
    "presentacion": "18 u",
    "imagen": "/images/productos/alfajor-surtido-diabetico-gran-valle-18-u.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "e6b7b502-3d3b-4f7f-ba40-95f13a0fa1cd",
    "nombre": "Alfajor Blanco relleno de Dulce de Leche",
    "marca": "Doninas",
    "presentacion": "40 gr",
    "imagen": "/images/productos/alfajor-blanco-relleno-de-dulce-de-leche-doninas-40-gr.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "21832fec-9f8e-449b-b8cd-8b1abd6d9c01",
    "nombre": "Alfajor Limón",
    "marca": "Doninas",
    "presentacion": "40 gr",
    "imagen": "/images/productos/alfajor-limon-doninas-40-gr.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "73696020-ee90-4791-a3c1-3774b376bb99",
    "nombre": "Alfajor Negro relleno de Dulce de Leche",
    "marca": "Doninas",
    "presentacion": "40 gr",
    "imagen": "/images/productos/alfajor-negro-relleno-de-dulce-de-leche-doninas-40-gr.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "998daeb2-aefc-4062-85a9-5b5a11ded447",
    "nombre": "Alfajor Pistacho",
    "marca": "Doninas",
    "presentacion": "40 gr",
    "imagen": "/images/productos/alfajor-pistacho-doninas-40-gr.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmrj7l7pa00hdru0d4o8nlby0",
    "nombre": "Bocadito Choc",
    "marca": "Smams",
    "presentacion": "80 gr",
    "imagen": "/images/productos/bocadito-choc-smams-80-gr.webp",
    "categoria": "Alfajores / Bocadito"
  },
  {
    "id": "cmhhz8cef00h8tl0c4rr0b2mn",
    "nombre": "Premezcla Rebozador",
    "marca": "Delicel",
    "presentacion": "500 gr",
    "imagen": "/images/productos/premezcla-rebozador-delicel-500-gr.webp",
    "categoria": "Rebozador"
  },
  {
    "id": "cmhhz85g100d8tl0cr77lxtzq",
    "nombre": "Rebozador",
    "marca": "Natural Sur",
    "presentacion": "500 gr",
    "imagen": "/images/productos/rebozador-natural-sur-500-gr.webp",
    "categoria": "Rebozador"
  },
  {
    "id": "cmhhz94jr00z0tl0ccl9igxoh",
    "nombre": "Rebozador",
    "marca": "Nani",
    "presentacion": "300 gr",
    "imagen": "/images/productos/rebozador-nani-300-gr.webp",
    "categoria": "Rebozador"
  },
  {
    "id": "cmmkzprvv00pql30cx01v4rre",
    "nombre": "Rebozador Natural",
    "marca": "Natuzen",
    "presentacion": "240 gr",
    "imagen": "/images/productos/rebozador-natural-natuzen-240-gr.webp",
    "categoria": "Rebozador"
  },
  {
    "id": "cmhhz9b3o013ctl0c5ek97qac",
    "nombre": "Rebozador",
    "marca": "Natuzen",
    "presentacion": "240 gr",
    "imagen": "/images/productos/rebozador-natuzen-240-gr.webp",
    "categoria": "Rebozador"
  },
  {
    "id": "3c22efb8-df91-44fd-8222-8aca71b1eeef",
    "nombre": "Rebozador",
    "marca": "Doña Pacha",
    "presentacion": "500 gr",
    "imagen": "/images/productos/rebozador-dona-pacha-500-gr.webp",
    "categoria": "Rebozador"
  },
  {
    "id": "cmml19dm100tzl30c7xbcr220",
    "nombre": "Rebozador Panko",
    "marca": "Nani",
    "presentacion": null,
    "imagen": "/images/productos/rebozador-panko-nani.webp",
    "categoria": "Rebozador"
  },
  {
    "id": "cmhhz8ziq00vwtl0c4qgd2pxe",
    "nombre": "Avena Tradicional",
    "marca": "Bio",
    "presentacion": "500 gr",
    "imagen": "/images/productos/avena-tradicional-bio-500-gr.webp",
    "categoria": "Avenas"
  },
  {
    "id": "cmhhz8zp600w0tl0ct40j2hxu",
    "nombre": "Avena Extrafina",
    "marca": "Bio",
    "presentacion": "500 gr",
    "imagen": "/images/productos/avena-extrafina-bio-500-gr.webp",
    "categoria": "Avenas"
  },
  {
    "id": "cmhhz8zx200w4tl0cqk06pxr0",
    "nombre": "Salvado de Avena",
    "marca": "Bio",
    "presentacion": "500 gr",
    "imagen": "/images/productos/salvado-de-avena-bio-500-gr.webp",
    "categoria": "Avenas"
  },
  {
    "id": "cmhhz903p00w8tl0coyshitvc",
    "nombre": "Copos de Avena",
    "marca": "Bio",
    "presentacion": "500 gr",
    "imagen": "/images/productos/copos-de-avena-bio-500-gr.webp",
    "categoria": "Avenas"
  },
  {
    "id": "cmhhz8g0a00jgtl0cw01mh9rz",
    "nombre": "Budín Marmolado",
    "marca": "Smams",
    "presentacion": "250 gr",
    "imagen": "/images/productos/budin-marmolado-smams-250-gr.webp",
    "categoria": "Budines"
  },
  {
    "id": "cmhhz8g5o00jktl0cq3c8aa5f",
    "nombre": "Budín Vainilla",
    "marca": "Smams",
    "presentacion": "250 gr",
    "imagen": "/images/productos/budin-vainilla-smams-250-gr.webp",
    "categoria": "Budines"
  },
  {
    "id": "cmhhz8gc100jotl0ci7x7rv50",
    "nombre": "Budín con chips de chocolate",
    "marca": "Smams",
    "presentacion": "250 gr",
    "imagen": "/images/productos/budin-con-chips-de-chocolate-smams-250-gr.webp",
    "categoria": "Budines"
  },
  {
    "id": "cmhhz8giq00jstl0cqs5fp5gv",
    "nombre": "Budín Limón",
    "marca": "Smams",
    "presentacion": "250 gr",
    "imagen": "/images/productos/budin-limon-smams-250-gr.webp",
    "categoria": "Budines"
  },
  {
    "id": "cmhhz8gp100jwtl0ceh7nbaud",
    "nombre": "Budín con Frutas",
    "marca": "Smams",
    "presentacion": "250 gr",
    "imagen": "/images/productos/budin-con-frutas-smams-250-gr.webp",
    "categoria": "Budines"
  },
  {
    "id": "cmhhz8gvz00k0tl0ciqi2yrg2",
    "nombre": "Budín Marmolado sin azúcar",
    "marca": "Smams",
    "presentacion": "200 gr",
    "imagen": "/images/productos/budin-marmolado-sin-azucar-smams-200-gr.webp",
    "categoria": "Budines"
  },
  {
    "id": "cmhhz8h2g00k4tl0c52xlkj2i",
    "nombre": "Budín Vainilla sin azúcar",
    "marca": "Smams",
    "presentacion": "200 gr",
    "imagen": "/images/productos/budin-vainilla-sin-azucar-smams-200-gr.webp",
    "categoria": "Budines"
  },
  {
    "id": "cmhhz8uib00sctl0c7o4quxgo",
    "nombre": "Granola crocante",
    "marca": "Patagonia Grains",
    "presentacion": "250 gr",
    "imagen": "/images/productos/granola-crocante-patagonia-grains-250-gr.webp",
    "categoria": "Granolas"
  },
  {
    "id": "cmhhz8uoj00sgtl0ci6idwcw1",
    "nombre": "Granola con almendras",
    "marca": "Patagonia Grains",
    "presentacion": "250 gr",
    "imagen": "/images/productos/granola-con-almendras-patagonia-grains-250-gr.webp",
    "categoria": "Granolas"
  },
  {
    "id": "cmmw9w5i9009joy0dxkeciqvr",
    "nombre": "Rosquitas sabor Vainilla",
    "marca": "Smams",
    "presentacion": "150 gr",
    "imagen": "/images/productos/rosquitas-sabor-vainilla-smams-150-gr.webp",
    "categoria": "Palmeritas, Grisines y Rosquitas"
  },
  {
    "id": "cmhhz91zf00xctl0c5efvcnlc",
    "nombre": "Rosquitas",
    "marca": "Madovic",
    "presentacion": "250 gr",
    "imagen": "/images/productos/rosquitas-madovic-250-gr.webp",
    "categoria": "Palmeritas, Grisines y Rosquitas"
  },
  {
    "id": "cmhhz7yan0090tl0cacd9d8kb",
    "nombre": "Palmeritas",
    "marca": "Madovic",
    "presentacion": "250 gr",
    "imagen": "/images/productos/palmeritas-madovic-250-gr.webp",
    "categoria": "Palmeritas, Grisines y Rosquitas"
  },
  {
    "id": "cmhhz7x9y008gtl0cpsoq7l9d",
    "nombre": "Bizcochos",
    "marca": "Naquet",
    "presentacion": "140 gr",
    "imagen": "/images/productos/bizcochos-naquet-140-gr.webp",
    "categoria": "Palmeritas, Grisines y Rosquitas"
  },
  {
    "id": "cmhhz7xhs008ktl0cc9hk9x00",
    "nombre": "Palmeritas",
    "marca": "Naquet",
    "presentacion": "160 gr",
    "imagen": "/images/productos/palmeritas-naquet-160-gr.webp",
    "categoria": "Palmeritas, Grisines y Rosquitas"
  },
  {
    "id": "cmhhz7xvo008stl0csrj90izl",
    "nombre": "Grisines Clásicos",
    "marca": "Naquet",
    "presentacion": "140 gr",
    "imagen": "/images/productos/grisines-clasicos-naquet-140-gr.webp",
    "categoria": "Palmeritas, Grisines y Rosquitas"
  },
  {
    "id": "cmhhz8da300hstl0c31fuhu5x",
    "nombre": "Grisines sabor Queso",
    "marca": "Naquet",
    "presentacion": "140 gr",
    "imagen": "/images/productos/grisines-sabor-queso-naquet-140-gr.webp",
    "categoria": "Palmeritas, Grisines y Rosquitas"
  },
  {
    "id": "cmhhz829k00bctl0cqffag6u4",
    "nombre": "Tostadas de arroz Clasicas",
    "marca": "Risky Dit",
    "presentacion": "150 gr",
    "imagen": "/images/productos/tostadas-de-arroz-clasicas-risky-dit-150-gr.webp",
    "categoria": "Tostadas"
  },
  {
    "id": "cmhhz86rt00dwtl0cswhzcqcx",
    "nombre": "Tostadas de arroz Con Sal",
    "marca": "Molinos del Bosque",
    "presentacion": "150 gr",
    "imagen": "/images/productos/tostadas-de-arroz-con-sal-molinos-del-bosque-150-gr.webp",
    "categoria": "Tostadas"
  },
  {
    "id": "cmhhz86yg00e0tl0czbm1ol2x",
    "nombre": "Tostadas de arroz Sin Sal",
    "marca": "Molinos del Bosque",
    "presentacion": "150 gr",
    "imagen": "/images/productos/tostadas-de-arroz-sin-sal-molinos-del-bosque-150-gr.webp",
    "categoria": "Tostadas"
  },
  {
    "id": "cmhhz88g900estl0ch0w1oych",
    "nombre": "Tostadas de arroz Dulce",
    "marca": "Molinos del Bosque",
    "presentacion": "150 gr",
    "imagen": "/images/productos/tostadas-de-arroz-dulce-molinos-del-bosque-150-gr.webp",
    "categoria": "Tostadas"
  },
  {
    "id": "cmhhz80as00a4tl0cxc1v3sro",
    "nombre": "Tostadas de arroz Light",
    "marca": "Molinos del Bosque",
    "presentacion": "150 gr",
    "imagen": "/images/productos/tostadas-de-arroz-light-molinos-del-bosque-150-gr.webp",
    "categoria": "Tostadas"
  },
  {
    "id": "cmhhz80hx00a8tl0cs8l60opc",
    "nombre": "Tostadas de arroz Integral",
    "marca": "Molinos del Bosque",
    "presentacion": "150 gr",
    "imagen": "/images/productos/tostadas-de-arroz-integral-molinos-del-bosque-150-gr.webp",
    "categoria": "Tostadas"
  },
  {
    "id": "cmhhz80o700actl0c81gab9r4",
    "nombre": "Tostadas de arroz Institucional",
    "marca": "Molinos del Bosque",
    "presentacion": null,
    "imagen": "/images/productos/tostadas-de-arroz-institucional-molinos-del-bosque.webp",
    "categoria": "Tostadas"
  },
  {
    "id": "cmhhz8yjv00v8tl0c1tbrtggq",
    "nombre": "Tostadas Clásicas",
    "marca": "Amadda",
    "presentacion": "144 gr",
    "imagen": "/images/productos/tostadas-clasicas-amadda-144-gr.webp",
    "categoria": "Tostadas"
  },
  {
    "id": "cmhhz8z7k00votl0cflgy49t7",
    "nombre": "Tostadas",
    "marca": "Crackines",
    "presentacion": "120 gr",
    "imagen": "/images/productos/tostadas-crackines-120-gr.webp",
    "categoria": "Tostadas"
  },
  {
    "id": "cmhhz88ks00ewtl0cnl3u68lw",
    "nombre": "Dulce de Membrillo",
    "marca": "Pizarro",
    "presentacion": "454 gr",
    "imagen": "/images/productos/dulce-de-membrillo-pizarro-454-gr.webp",
    "categoria": "Membrillos"
  },
  {
    "id": "cmhhz832s00bstl0cm7al6exb",
    "nombre": "Dulce de Membrillo",
    "marca": "Pizarro",
    "presentacion": "650 gr",
    "imagen": "/images/productos/dulce-de-membrillo-pizarro-650-gr.webp",
    "categoria": "Membrillos"
  },
  {
    "id": "cmhhz83ae00bwtl0capmgv9j1",
    "nombre": "Bombón Membrillo",
    "marca": "Pizarro",
    "presentacion": "24 u",
    "imagen": "/images/productos/bombon-membrillo-pizarro-24-u.webp",
    "categoria": "Membrillos"
  },
  {
    "id": "cmhhz84s300cstl0ctqjlh8qi",
    "nombre": "Dulce de Batata Vainilla Diabético",
    "marca": "Orieta",
    "presentacion": "400 gr",
    "imagen": "/images/productos/dulce-de-batata-vainilla-diabetico-orieta-400-gr.webp",
    "categoria": "Membrillos"
  },
  {
    "id": "cmhhz84ya00cwtl0cxzlwhhaf",
    "nombre": "Dulce de Membrillo Diabetico",
    "marca": "Orieta",
    "presentacion": "400 gr",
    "imagen": "/images/productos/dulce-de-membrillo-diabetico-orieta-400-gr.webp",
    "categoria": "Membrillos"
  },
  {
    "id": "cmhhz84ek00cktl0c1cpze5mb",
    "nombre": "Mermelada de Durazno",
    "marca": "Orieta",
    "presentacion": "340 gr",
    "imagen": "/images/productos/mermelada-de-durazno-orieta-340-gr.webp",
    "categoria": "Dulces y Mermeladas"
  },
  {
    "id": "cmhhz89ts00fotl0ceehuxsgg",
    "nombre": "Mermelada de Ciruela",
    "marca": "Orieta",
    "presentacion": "340 gr",
    "imagen": "/images/productos/mermelada-de-ciruela-orieta-340-gr.webp",
    "categoria": "Dulces y Mermeladas"
  },
  {
    "id": "cmhhz8a0000fstl0c9wkm421g",
    "nombre": "Mermelada de Damasco",
    "marca": "Orieta",
    "presentacion": "340 gr",
    "imagen": "/images/productos/mermelada-de-damasco-orieta-340-gr.webp",
    "categoria": "Dulces y Mermeladas"
  },
  {
    "id": "cmhhz875b00e4tl0c8gwf5dsr",
    "nombre": "Mermelada de Naranja",
    "marca": "Orieta",
    "presentacion": "340 gr",
    "imagen": "/images/productos/mermelada-de-naranja-orieta-340-gr.webp",
    "categoria": "Dulces y Mermeladas"
  },
  {
    "id": "cmhhz84lg00cotl0ckhnx3a1j",
    "nombre": "Mermelada de Frutilla",
    "marca": "Orieta",
    "presentacion": "340 gr",
    "imagen": "/images/productos/mermelada-de-frutilla-orieta-340-gr.webp",
    "categoria": "Dulces y Mermeladas"
  },
  {
    "id": "cmml0er5100rpl30cv6hwwd0b",
    "nombre": "Jalea de Membrillo",
    "marca": "Pizarro",
    "presentacion": "350 gr",
    "imagen": "/images/productos/jalea-de-membrillo-pizarro-350-gr.webp",
    "categoria": "Dulces y Mermeladas"
  },
  {
    "id": "cmhhz9d3c014ktl0cd4t0rt7o",
    "nombre": "Azúcar impalpable",
    "marca": "Pérgola",
    "presentacion": "250 gr",
    "imagen": "/images/productos/azucar-impalpable-pergola-250-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9dc9014otl0ckct1u4uv",
    "nombre": "Polvo para Hornear",
    "marca": "Pérgola",
    "presentacion": "50 gr",
    "imagen": "/images/productos/polvo-para-hornear-pergola-50-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9di2014stl0caqcon28w",
    "nombre": "Coco Rallado",
    "marca": "Pérgola",
    "presentacion": "50 gr",
    "imagen": "/images/productos/coco-rallado-pergola-50-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9dp8014wtl0ct4336tca",
    "nombre": "Goma Xantica",
    "marca": "Pérgola",
    "presentacion": "50 gr",
    "imagen": "/images/productos/goma-xantica-pergola-50-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9dw00150tl0ce36ionjx",
    "nombre": "Goma Xantica",
    "marca": "Pérgola",
    "presentacion": "25 gr",
    "imagen": "/images/productos/goma-xantica-pergola-25-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9e2n0154tl0comjvt1ab",
    "nombre": "Aji Molido",
    "marca": "Pérgola",
    "presentacion": "25 gr",
    "imagen": "/images/productos/aji-molido-pergola-25-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9e9v0158tl0c1l3dk9bd",
    "nombre": "Oregano",
    "marca": "Pérgola",
    "presentacion": "25 gr",
    "imagen": "/images/productos/oregano-pergola-25-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9egp015ctl0cvbcg0uwi",
    "nombre": "Pimentón",
    "marca": "Pérgola",
    "presentacion": "25 gr",
    "imagen": "/images/productos/pimenton-pergola-25-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9eod015gtl0cgmzgzkbp",
    "nombre": "Provenzal",
    "marca": "Pérgola",
    "presentacion": "25 gr",
    "imagen": "/images/productos/provenzal-pergola-25-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9euy015ktl0ceyvloyuv",
    "nombre": "Condimento para Pizza",
    "marca": "Pérgola",
    "presentacion": "25 gr",
    "imagen": "/images/productos/condimento-para-pizza-pergola-25-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9f0c015otl0c3jb3e9up",
    "nombre": "Esencia de Vainilla",
    "marca": "Pérgola",
    "presentacion": "100 cc",
    "imagen": "/images/productos/esencia-de-vainilla-pergola-100-cc.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9f5q015stl0cd0pxxwzh",
    "nombre": "Esencia de Azahar",
    "marca": "Pérgola",
    "presentacion": "100 cc",
    "imagen": "/images/productos/esencia-de-azahar-pergola-100-cc.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz9fbg015wtl0cip7050wh",
    "nombre": "Esencia de Pan Dulce",
    "marca": "Pérgola",
    "presentacion": "100 cc",
    "imagen": "/images/productos/esencia-de-pan-dulce-pergola-100-cc.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmhhz8ea400ictl0c58ga0hov",
    "nombre": "Curcuma Molida",
    "marca": "Pérgola",
    "presentacion": "25 gr",
    "imagen": "/images/productos/curcuma-molida-pergola-25-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmml0ki0f00scl30cchno46tr",
    "nombre": "Cacao Amargo",
    "marca": "Pérgola",
    "presentacion": "100 gr",
    "imagen": "/images/productos/cacao-amargo-pergola-100-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmq08ym2n00c8mr0de7gv2mia",
    "nombre": "Condimento para Arroz",
    "marca": "Pérgola",
    "presentacion": "25 gr",
    "imagen": "/images/productos/condimento-para-arroz-pergola-25-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmml0j6au00s7l30c03yjlxyn",
    "nombre": "Pimienta Blanca Molida",
    "marca": "Pérgola",
    "presentacion": "25 gr",
    "imagen": "/images/productos/pimienta-blanca-molida-pergola-25-gr.webp",
    "categoria": "Condimentos"
  },
  {
    "id": "cmm11god5004tl30cd7yqqld9",
    "nombre": "Barrita de Proteína de Sal Marina Y Almendras",
    "marca": "Zanna´s",
    "presentacion": null,
    "imagen": "/images/productos/barrita-de-proteina-de-sal-marina-y-almendras-zanna-s.webp",
    "categoria": "Barras de Cereal / Proteicas"
  },
  {
    "id": "cmm11k21s0056l30cn77yrj0n",
    "nombre": "Barrita de Proteína de Coco y Cacao",
    "marca": "Zanna´s",
    "presentacion": null,
    "imagen": "/images/productos/barrita-de-proteina-de-coco-y-cacao-zanna-s.webp",
    "categoria": "Barras de Cereal / Proteicas"
  },
  {
    "id": "cmm11is7t0050l30c9564lq9n",
    "nombre": "Barrita de Proteína de Arandanos",
    "marca": "Zanna´s",
    "presentacion": null,
    "imagen": "/images/productos/barrita-de-proteina-de-arandanos-zanna-s.webp",
    "categoria": "Barras de Cereal / Proteicas"
  },
  {
    "id": "cmhhz80ty00agtl0c8ibojqgv",
    "nombre": "Barritas de cereales sabor Pasas y Mani",
    "marca": "Molinos del Bosque",
    "presentacion": "20 u",
    "imagen": "/images/productos/barritas-de-cereales-sabor-pasas-y-mani-molinos-del-bosque-20-u.webp",
    "categoria": "Barras de Cereal / Proteicas"
  },
  {
    "id": "cmhhz80zq00aktl0crrl71ysd",
    "nombre": "Barritas de cereales sabor Choco Pasas y Mani",
    "marca": "Molino del Bosque",
    "presentacion": "20 u",
    "imagen": "/images/productos/barritas-de-cereales-sabor-choco-pasas-y-mani-molino-del-bosque-20-u.webp",
    "categoria": "Barras de Cereal / Proteicas"
  },
  {
    "id": "cmhhz8kvr00mgtl0cv6qyoud9",
    "nombre": "Barrita de arroz Chocolate",
    "marca": "Lulemuu",
    "presentacion": null,
    "imagen": "/images/productos/barrita-de-arroz-chocolate-lulemuu.webp",
    "categoria": "Barras de Cereal / Proteicas"
  },
  {
    "id": "cmhhz8ezu00istl0cumtd7y10",
    "nombre": "Barrita de arroz Yogurt",
    "marca": "Lulemuu",
    "presentacion": null,
    "imagen": "/images/productos/barrita-de-arroz-yogurt-lulemuu.webp",
    "categoria": "Barras de Cereal / Proteicas"
  },
  {
    "id": "cmhhz8l0c00mktl0cnv4w7zyo",
    "nombre": "Barrita de arroz Chocolate Blanco",
    "marca": "Lulemuu",
    "presentacion": null,
    "imagen": "/images/productos/barrita-de-arroz-chocolate-blanco-lulemuu.webp",
    "categoria": "Barras de Cereal / Proteicas"
  },
  {
    "id": "cmhhz8f7h00iwtl0cxpqzpd6s",
    "nombre": "Barrita de arroz sabor Dulce de Leche",
    "marca": "Lulemuu",
    "presentacion": null,
    "imagen": "/images/productos/barrita-de-arroz-sabor-dulce-de-leche-lulemuu.webp",
    "categoria": "Barras de Cereal / Proteicas"
  },
  {
    "id": "cmhhz8l5j00motl0cxw020iyh",
    "nombre": "Barrita de arroz sabor Limón",
    "marca": "Lulemuu",
    "presentacion": null,
    "imagen": "/images/productos/barrita-de-arroz-sabor-limon-lulemuu.webp",
    "categoria": "Barras de Cereal / Proteicas"
  },
  {
    "id": "a1926a55-32c3-4a9c-87d9-7525a23715fe",
    "nombre": "Gotita sabor Frutilla",
    "marca": "Mapsa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/gotita-sabor-frutilla-mapsa-500-gr.webp",
    "categoria": "Chocolates / Bocaditos"
  },
  {
    "id": "cmhhz8a7k00fwtl0cmuhfoc3a",
    "nombre": "Gotita Blanca",
    "marca": "Mapsa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/gotita-blanca-mapsa-500-gr.webp",
    "categoria": "Chocolates / Bocaditos"
  },
  {
    "id": "cmhhz854000d0tl0cg2pzmsgp",
    "nombre": "Gotita Semi Amarga",
    "marca": "Mapsa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/gotita-semi-amarga-mapsa-500-gr.webp",
    "categoria": "Chocolates / Bocaditos"
  },
  {
    "id": "cmhhz859c00d4tl0c5gzl4lwl",
    "nombre": "Botón Marrón Mapsacuber",
    "marca": "Mapsa",
    "presentacion": "500 gr",
    "imagen": "/images/productos/boton-marron-mapsacuber-mapsa-500-gr.webp",
    "categoria": "Chocolates / Bocaditos"
  },
  {
    "id": "cmhhz81nx00b0tl0cghb5c6zf",
    "nombre": "Conito relleno de Dulce de Leche",
    "marca": "Banda Naranja",
    "presentacion": "9 u",
    "imagen": "/images/productos/conito-relleno-de-dulce-de-leche-banda-naranja-9-u.webp",
    "categoria": "Chocolates / Bocaditos"
  },
  {
    "id": "706067bf-63dd-4df1-aa54-14cd51947e2f",
    "nombre": "Coco bocados Algarroba y Pasas de Uva",
    "marca": null,
    "presentacion": null,
    "imagen": "/images/productos/coco-bocados-algarroba-y-pasas-de-uva.webp",
    "categoria": "Chocolates / Bocaditos"
  },
  {
    "id": "0cdefe16-185a-4e12-be78-b67e0254e9d3",
    "nombre": "Coco bocados de Cacao y Nuez",
    "marca": null,
    "presentacion": null,
    "imagen": "/images/productos/coco-bocados-de-cacao-y-nuez.webp",
    "categoria": "Chocolates / Bocaditos"
  },
  {
    "id": "cmhhz8lba00mstl0cqn98sbz0",
    "nombre": "Cubanitos Rellleno de Avellana Repop Negro",
    "marca": "Lulemuu",
    "presentacion": "20 u",
    "imagen": "/images/productos/cubanitos-rellleno-de-avellana-repop-negro-lulemuu-20-u.webp",
    "categoria": "Chocolates / Bocaditos"
  },
  {
    "id": "cmhhz8lgf00mwtl0cfxje003k",
    "nombre": "Cubanitos Rellleno de Avellana Repop Blanco",
    "marca": "Lulemuu",
    "presentacion": "20 u",
    "imagen": "/images/productos/cubanitos-rellleno-de-avellana-repop-blanco-lulemuu-20-u.webp",
    "categoria": "Chocolates / Bocaditos"
  },
  {
    "id": "cmhhz8ly600n8tl0coh8b16f8",
    "nombre": "Oblea de arroz Limu",
    "marca": "Lulemuu",
    "presentacion": "20 u",
    "imagen": "/images/productos/oblea-de-arroz-limu-lulemuu-20-u.webp",
    "categoria": "Chocolates / Bocaditos"
  },
  {
    "id": "cmhhz8m2x00nctl0cnmgu3a93",
    "nombre": "Oblea de arroz Chorqui sabor Maní",
    "marca": "Lulemuu",
    "presentacion": "20 u",
    "imagen": "/images/productos/oblea-de-arroz-chorqui-sabor-mani-lulemuu-20-u.webp",
    "categoria": "Chocolates / Bocaditos"
  },
  {
    "id": "cmhhz8kpr00mctl0c9ju68pvc",
    "nombre": "Pan Rallado",
    "marca": "Smams",
    "presentacion": "350 gr",
    "imagen": "/images/productos/pan-rallado-smams-350-gr.webp",
    "categoria": "Pan rallado"
  },
  {
    "id": "cmhhz8tlb00rstl0cy1nhoe7a",
    "nombre": "Pan Rallado",
    "marca": "Dimax",
    "presentacion": "500 gr",
    "imagen": "/images/productos/pan-rallado-dimax-500-gr.webp",
    "categoria": "Pan rallado"
  },
  {
    "id": "cmhhz8tpp00rwtl0ceankqvyz",
    "nombre": "Pan Rallado",
    "marca": "Dimax",
    "presentacion": "250 gr",
    "imagen": "/images/productos/pan-rallado-dimax-250-gr.webp",
    "categoria": "Pan rallado"
  },
  {
    "id": "cmhhz8yp100vctl0cbvpxeevi",
    "nombre": "Pan Rallado",
    "marca": "Amadda",
    "presentacion": "500 gr",
    "imagen": "/images/productos/pan-rallado-amadda-500-gr.webp",
    "categoria": "Pan rallado"
  },
  {
    "id": "cmhhz9ayg0138tl0cfye0tzj6",
    "nombre": "Pan Rallado",
    "marca": "Natuzen",
    "presentacion": "450 gr",
    "imagen": "/images/productos/pan-rallado-natuzen-450-gr.webp",
    "categoria": "Pan rallado"
  },
  {
    "id": "cmhhz948h00ystl0cqfhazxsr",
    "nombre": "Leche de Almendra",
    "marca": "Tratenfu",
    "presentacion": "1 L",
    "imagen": "/images/productos/leche-de-almendra-tratenfu-1-l.webp",
    "categoria": "Leches"
  },
  {
    "id": "cmhhz94dt00ywtl0c2lij6gka",
    "nombre": "Leche de Coco",
    "marca": "Tratenfu",
    "presentacion": "1 L",
    "imagen": "/images/productos/leche-de-coco-tratenfu-1-l.webp",
    "categoria": "Leches"
  },
  {
    "id": "cmsdzp7eo0117ru0dv94ja77h",
    "nombre": "Leche de Almendra y Vainilla",
    "marca": "Tratenfu",
    "presentacion": "1 L",
    "imagen": "/images/productos/leche-de-almendra-y-vainilla-tratenfu-1-l.webp",
    "categoria": "Leches"
  },
  {
    "id": "d3f465f7-278f-4563-a00f-99a74384e0f8",
    "nombre": "Almohadillas de Chocolate con Stevia",
    "marca": "Patagonia Grains",
    "presentacion": "100 gr",
    "imagen": "/images/productos/almohadillas-de-chocolate-con-stevia-patagonia-grains-100-gr.webp",
    "categoria": "Hojuelas / Almohadillas"
  },
  {
    "id": "17353853-f585-4710-8aef-16fcf967c556",
    "nombre": "Almohadillas de Frutilla con Stevia",
    "marca": "Patagonia Grains",
    "presentacion": "100 gr",
    "imagen": "/images/productos/almohadillas-de-frutilla-con-stevia-patagonia-grains-100-gr.webp",
    "categoria": "Hojuelas / Almohadillas"
  },
  {
    "id": "f6295229-b851-4014-83da-ddb93c9a7e4e",
    "nombre": "Hojuelas rellenas de Avellana",
    "marca": "Patagonia Grains",
    "presentacion": "100 gr",
    "imagen": "/images/productos/hojuelas-rellenas-de-avellana-patagonia-grains-100-gr.webp",
    "categoria": "Hojuelas / Almohadillas"
  },
  {
    "id": "19df0cf1-cf53-471d-b2f7-860ae85b1c3d",
    "nombre": "Hojuelas rellenas de Frutilla",
    "marca": "Patagonia Grains",
    "presentacion": "100 gr",
    "imagen": "/images/productos/hojuelas-rellenas-de-frutilla-patagonia-grains-100-gr.webp",
    "categoria": "Hojuelas / Almohadillas"
  },
  {
    "id": "31ff3d29-3829-4241-b40c-2c7664831bcd",
    "nombre": "Hojuelas rellenas de Limón",
    "marca": "Patagonia Grains",
    "presentacion": "100 gr",
    "imagen": "/images/productos/hojuelas-rellenas-de-limon-patagonia-grains-100-gr.webp",
    "categoria": "Hojuelas / Almohadillas"
  },
  {
    "id": "cmmbat2ia00f6l30cggci9r1x",
    "nombre": "Pan de Molde con Semillas",
    "marca": "Bio",
    "presentacion": "200 gr",
    "imagen": "/images/productos/pan-de-molde-con-semillas-bio-200-gr.webp",
    "categoria": "Panes Bio / Nutrisa"
  },
  {
    "id": "cmmbarmep00eyl30c37p7a0dq",
    "nombre": "Pan de Molde clásico",
    "marca": "Bio",
    "presentacion": "200 gr",
    "imagen": "/images/productos/pan-de-molde-clasico-bio-200-gr.webp",
    "categoria": "Panes Bio / Nutrisa"
  },
  {
    "id": "cmmbauysp00fcl30c6bdbij3v",
    "nombre": "Pan de Campero con Semillas",
    "marca": "Bio",
    "presentacion": "190 gr",
    "imagen": "/images/productos/pan-de-campero-con-semillas-bio-190-gr.webp",
    "categoria": "Panes Bio / Nutrisa"
  },
  {
    "id": "cmmbau3f100f9l30ctat7m04r",
    "nombre": "Pan Campero clásico",
    "marca": "Bio",
    "presentacion": "190 gr",
    "imagen": "/images/productos/pan-campero-clasico-bio-190-gr.webp",
    "categoria": "Panes Bio / Nutrisa"
  },
  {
    "id": "cmrbbqsn200ebru0dd5yxck5v",
    "nombre": "Pan de Molde Blanco",
    "marca": "Nutrisa",
    "presentacion": "600 gr",
    "imagen": "/images/productos/pan-de-molde-blanco-nutrisa-600-gr.webp",
    "categoria": "Panes Bio / Nutrisa"
  },
  {
    "id": "cmrbbrsw700ehru0d1or68q9i",
    "nombre": "Pan de Molde con Semillas",
    "marca": "Nutrisa",
    "presentacion": "600 gr",
    "imagen": "/images/productos/pan-de-molde-con-semillas-nutrisa-600-gr.webp",
    "categoria": "Panes Bio / Nutrisa"
  },
  {
    "id": "a5f3d4a0-4307-4008-b79d-b93cc1fafcbb",
    "nombre": "Pan mini Baguette 4u",
    "marca": "Nutrisa",
    "presentacion": "400 gr",
    "imagen": "/images/productos/pan-mini-baguette-4u-nutrisa-400-gr.webp",
    "categoria": "Panes Bio / Nutrisa"
  },
  {
    "id": "cmm178h9e006il30cawd7jwbq",
    "nombre": "Tapa para Alfajor sabor Chocolate",
    "marca": "Doninas",
    "presentacion": "200 gr",
    "imagen": "/images/productos/tapa-para-alfajor-sabor-chocolate-doninas-200-gr.webp",
    "categoria": "Tapas de Alfajor"
  },
  {
    "id": "cmm179g3y006ol30cw5b8aiw3",
    "nombre": "Tapa para Alfajor sabor Vainilla",
    "marca": "Doninas",
    "presentacion": "200 gr",
    "imagen": "/images/productos/tapa-para-alfajor-sabor-vainilla-doninas-200-gr.webp",
    "categoria": "Tapas de Alfajor"
  },
  {
    "id": "cmqgtiw2v00l7mr0dulmjlx06",
    "nombre": "Tortillas",
    "marca": "Cabronas",
    "presentacion": "220 gr",
    "imagen": "/images/productos/tortillas-cabronas-220-gr.webp",
    "categoria": "Tortillas"
  },
  {
    "id": "cmhhz8bdn00gktl0cfecgpayz",
    "nombre": "Vainilllas por docena",
    "marca": "Santa María",
    "presentacion": "12 u",
    "imagen": "/images/productos/vainilllas-por-docena-santa-maria-12-u.webp",
    "categoria": "Vainillas y masas secas"
  },
  {
    "id": "cmp1wgjn8004bpj0d4hlgrkly",
    "nombre": "Masas Secas",
    "marca": "Madovic",
    "presentacion": null,
    "imagen": "/images/productos/masas-secas-madovic.webp",
    "categoria": "Vainillas y masas secas"
  },
  {
    "id": "cmp1vtudj003opj0dzzymieqr",
    "nombre": "Vainillas por docena",
    "marca": "Madovic",
    "presentacion": "220 gr",
    "imagen": "/images/productos/vainillas-por-docena-madovic-220-gr.webp",
    "categoria": "Vainillas y masas secas"
  }
];
