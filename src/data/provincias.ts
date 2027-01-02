/**
 * Provincias con entrega directa, con todos sus departamentos.
 *
 * Los departamentos salen de Georef (datos.gob.ar). `localidades` son las más conocidas de
 * cada uno, para que el comercio se reconozca: no es una lista completa.
 */
export interface Provincia {
  slug: string;
  name: string;
  /** Cantidad de departamentos, derivada de las zonas. */
  departamentos: number;
  descripcion: string;
  intro: string;
  entregas: string;
  comercios: string;
  zonas: { nombre: string; departamentos: { nombre: string; localidades: string }[] }[];
}

type Datos = Omit<Provincia, 'departamentos' | 'zonas'> & { zonas: Record<string, [string, string][]> };

const registro: Datos[] = [
  {
    slug: 'mendoza',
    name: 'Mendoza',
    descripcion: 'Distribuidora mayorista sin gluten y sin TACC en Mendoza: Godoy Cruz, Guaymallén, Luján, San Martín, San Rafael y los 18 departamentos.',
    intro: 'Mendoza es nuestra base: desde acá abastecemos a dietéticas, almacenes, supermercados y gastronomía de los 18 departamentos. Comprar sin gluten y sin TACC a un mayorista de la provincia evita el flete desde Buenos Aires y permite reponer en pedidos más chicos y más seguidos.',
    entregas: 'En el Gran Mendoza la frecuencia de entrega es mayor. En el Este, el Valle de Uco, Lavalle y el Sur coordinamos cada entrega según la zona y el volumen del pedido. Escribinos con tu departamento y te confirmamos el próximo reparto.',
    comercios: 'En el Gran Mendoza el surtido suele empezar por galletas, premezclas y fideos, que son la compra de todos los días. En las zonas turísticas, como Luján de Cuyo, el Valle de Uco o San Rafael, hoteles, bodegas y restaurantes suman tostadas, panes y budines para resolver el desayuno y la mesa de quien no puede comer gluten.',
    zonas: {
      'Gran Mendoza': [
        ['Capital', 'Ciudad de Mendoza'],
        ['Godoy Cruz', 'Godoy Cruz, Villa Hipódromo, Benegas'],
        ['Guaymallén', 'Villa Nueva, Dorrego, Rodeo de la Cruz'],
        ['Las Heras', 'Las Heras, El Challao, Uspallata'],
        ['Luján de Cuyo', 'Luján de Cuyo, Chacras de Coria, Perdriel'],
        ['Maipú', 'Maipú, Gutiérrez, Rodeo del Medio'],
      ],
      'Norte y Este': [
        ['Lavalle', 'Villa Tulumaya, Costa de Araujo'],
        ['San Martín', 'San Martín, Palmira'],
        ['Junín', 'Junín, La Colonia'],
        ['Rivadavia', 'Rivadavia, La Central'],
        ['Santa Rosa', 'Santa Rosa, Las Catitas'],
        ['La Paz', 'La Paz'],
      ],
      'Valle de Uco': [
        ['Tunuyán', 'Tunuyán, Vista Flores'],
        ['Tupungato', 'Tupungato, San José'],
        ['San Carlos', 'San Carlos, Eugenio Bustos, La Consulta'],
      ],
      'Sur': [
        ['San Rafael', 'San Rafael, Villa Atuel, Monte Comán'],
        ['General Alvear', 'General Alvear, Bowen'],
        ['Malargüe', 'Malargüe'],
      ],
    },
  },
  {
    slug: 'san-juan',
    name: 'San Juan',
    descripcion: 'Distribuidora mayorista sin gluten y sin TACC en San Juan: Capital, Rawson, Chimbas, Rivadavia, Pocito, Caucete y los 19 departamentos.',
    intro: 'Abastecemos a comercios de los 19 departamentos de San Juan con productos sin gluten y sin TACC, desde Mendoza y sin pasar por Buenos Aires. Un solo proveedor para galletas, harinas, pastas, snacks y dulces simplifica la compra de un rubro que suele repartirse entre muchos.',
    entregas: 'Las entregas a San Juan se planifican periódicamente, así que conviene armar el pedido con algo de anticipación. Para Jáchal, Iglesia, Calingasta y Valle Fértil las coordinamos según el volumen. Escribinos con tu departamento y te confirmamos la próxima fecha.',
    comercios: 'En el Gran San Juan las dietéticas y los autoservicios sostienen la reposición. En los departamentos más alejados rinde un surtido corto y de buen vencimiento: fideos, premezclas, tostadas y galletas envasadas, que aguantan bien entre un pedido y el siguiente.',
    zonas: {
      'Gran San Juan': [
        ['Capital', 'Ciudad de San Juan'],
        ['Rawson', 'Villa Krause'],
        ['Rivadavia', 'Rivadavia, La Bebida'],
        ['Chimbas', 'Chimbas'],
        ['Santa Lucía', 'Santa Lucía'],
        ['Pocito', 'Villa Aberastain'],
      ],
      'Valles cercanos': [
        ['Albardón', 'General San Martín'],
        ['Angaco', 'Villa El Salvador'],
        ['San Martín', 'San Martín'],
        ['Caucete', 'Caucete'],
        ['9 de Julio', '9 de Julio'],
        ['25 de Mayo', 'Santa Rosa'],
        ['Sarmiento', 'Media Agua, Los Berros'],
        ['Ullum', 'Villa Ibáñez'],
        ['Zonda', 'Villa Basilio Nievas'],
      ],
      'Cordillera, norte y este': [
        ['Calingasta', 'Barreal, Tamberías'],
        ['Iglesia', 'Rodeo, Las Flores'],
        ['Jáchal', 'San José de Jáchal'],
        ['Valle Fértil', 'San Agustín'],
      ],
    },
  },
  {
    slug: 'san-luis',
    name: 'San Luis',
    descripcion: 'Distribuidora mayorista sin gluten y sin TACC en San Luis: capital, Villa Mercedes, Merlo, La Toma y los 9 departamentos. Venta a comercios.',
    intro: 'Llevamos productos sin gluten y sin TACC a comercios de los 9 departamentos de San Luis, desde la capital y Villa Mercedes hasta Merlo y el sur provincial. Al ser un mayorista de Cuyo, trabajamos con pedidos pensados para la región y con trato directo.',
    entregas: 'Las entregas a San Luis se planifican periódicamente, según la zona y el volumen. Si tu comercio está lejos de la capital o de Villa Mercedes, escribinos con tu localidad y te confirmamos la próxima fecha y las condiciones.',
    comercios: 'En la capital y Villa Mercedes la demanda es la de todo el año, con harinas, fideos y galletas a la cabeza. En Merlo y la Costa de los Comechingones pesa el turismo: alojamientos y confiterías necesitan opciones aptas para el desayuno, y los almacenes venden más snacks y alfajores en temporada.',
    zonas: {
      'Centro': [
        ['Juan Martín de Pueyrredón', 'San Luis capital, Juana Koslay, La Punta, Potrero de los Funes'],
        ['General Pedernera', 'Villa Mercedes, Justo Daract'],
        ['Coronel Pringles', 'La Toma, El Trapiche'],
      ],
      'Norte y sierras': [
        ['Junín', 'Merlo, Santa Rosa del Conlara'],
        ['Chacabuco', 'Concarán, Tilisarao, Naschel'],
        ['Libertador General San Martín', 'San Martín'],
        ['Ayacucho', 'San Francisco del Monte de Oro, Quines, Luján'],
        ['Belgrano', 'Villa General Roca, Nogolí'],
      ],
      'Sur': [
        ['Gobernador Dupuy', 'Buena Esperanza, Unión, Arizona'],
      ],
    },
  },
];

export const provincias: Provincia[] = registro.map(p => {
  const zonas = Object.entries(p.zonas).map(([nombre, deptos]) => ({
    nombre,
    departamentos: deptos.map(([nombre, localidades]) => ({ nombre, localidades })),
  }));
  return { ...p, zonas, departamentos: zonas.reduce((n, z) => n + z.departamentos.length, 0) };
});
