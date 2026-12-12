import aguacate from './recursos/aguacate.webp';
import tomate from './recursos/tomate.webp';
import zanahoria from './recursos/zanahoria.webp';
import huevos from './recursos/huevos.webp';
import mora from './recursos/mora.webp';

export const CATEGORIAS = [
  { id: 'frutas', nombre: 'Frutas', detalle: 'Frutas recién cosechadas', signo: 'apple' },
  { id: 'verduras', nombre: 'Verduras', detalle: 'Frescas y de temporada', signo: 'carrot' },
  { id: 'huevos', nombre: 'Huevos y lácteos', detalle: 'De la finca a tu mesa', signo: 'egg' },
  { id: 'despensa', nombre: 'Despensa', detalle: 'Productos de la región', signo: 'basket' },
];

export const PRODUCTOS = [
  { id: 'aguacate-hass', nombre: 'Aguacates Hass', categoria: 'frutas', precio: 8500, unidad: 'kg', stock: 48, productor: 'Elena Rojas', municipio: 'La Ceja', imagen: aguacate, descripcion: 'Aguacates Hass cultivados en La Ceja. Su pulpa cremosa va bien en ensaladas o acompañando la comida.' },
  { id: 'tomate-chonto', nombre: 'Tomates de rama', categoria: 'verduras', precio: 4200, unidad: 'kg', stock: 50, productor: 'Juan Carlos Gómez', municipio: 'La Ceja', imagen: tomate, descripcion: 'Tomates cosechados esta semana. Puedes recogerlos en la finca o acordar un lugar de entrega con el productor.' },
  { id: 'zanahoria', nombre: 'Zanahorias frescas', categoria: 'verduras', precio: 3000, unidad: 'kg', stock: 36, productor: 'Patricia Ramírez', municipio: 'Rionegro', imagen: zanahoria, descripcion: 'Zanahorias frescas de cultivo local, por kilo. Puedes coordinar la recogida directamente con la productora.' },
  { id: 'huevos-campesinos', nombre: 'Huevos de gallinas camperas', categoria: 'huevos', precio: 18000, unidad: 'docena', stock: 12, productor: 'Lucía Montoya', municipio: 'El Retiro', imagen: huevos, descripcion: 'Huevos de granja vendidos por docena. Coordina el pago y la entrega directamente con la productora.' },
  { id: 'mora-castilla', nombre: 'Mora de Castilla', categoria: 'frutas', precio: 6000, unidad: 'kg', stock: 0, productor: 'Emily Salazar', municipio: 'La Ceja', imagen: mora, descripcion: 'Mora local cultivada en La Ceja. Esta cosecha ya se agotó.' },
];

const numeroCop = new Intl.NumberFormat('es-CO', { useGrouping: 'always' });

export function moneda(valor) {
  return `COP ${numeroCop.format(valor)}`;
}

export function categoriaNombre(id) {
  return CATEGORIAS.find((categoria) => categoria.id === id)?.nombre ?? 'Productos';
}

const normalizar = (texto) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();

export function filtrarProductos(productos, filtros = {}) {
  const consulta = normalizar(filtros.q ?? '');
  const elegidos = productos.filter((producto) => {
    const texto = normalizar(`${producto.nombre} ${producto.productor} ${producto.municipio}`);
    return (!consulta || texto.includes(consulta))
      && (!filtros.categoria || producto.categoria === filtros.categoria)
      && (!filtros.disponibles || producto.stock > 0)
      && (!filtros.municipio || producto.municipio === filtros.municipio)
      && (!filtros.minimo || producto.precio >= Number(filtros.minimo))
      && (!filtros.maximo || producto.precio <= Number(filtros.maximo));
  });
  if (filtros.orden === 'precio-asc') return elegidos.sort((a, b) => a.precio - b.precio);
  if (filtros.orden === 'precio-desc') return elegidos.sort((a, b) => b.precio - a.precio);
  return elegidos;
}
