import { describe, expect, it } from 'vitest';
import { filtrarProductos, moneda } from './catalogo';

const productos = [
  { id: 'uno', nombre: 'Tomates de rama', productor: 'Gómez', municipio: 'La Ceja', categoria: 'verduras', precio: 4200, stock: 10 },
  { id: 'dos', nombre: 'Mora', productor: 'Rojas', municipio: 'Rionegro', categoria: 'frutas', precio: 6200, stock: 0 },
  { id: 'tres', nombre: 'Zanahorias', productor: 'Ramírez', municipio: 'Rionegro', categoria: 'verduras', precio: 3000, stock: 22 },
];

describe('búsqueda de productos', () => {
  it('encuentra el texto sin depender de mayúsculas o tildes', () => {
    expect(filtrarProductos(productos, { q: '  GOMEZ ' }).map((p) => p.id)).toEqual(['uno']);
  });

  it('combina la categoría, disponibilidad y rangos de precio sin alterar el catálogo', () => {
    expect(filtrarProductos(productos, { categoria: 'verduras', disponibles: true, maximo: 4200, orden: 'precio-asc' }).map((p) => p.id)).toEqual(['tres', 'uno']);
    expect(filtrarProductos(productos, { municipio: 'Rionegro', disponibles: true }).map((p) => p.id)).toEqual(['tres']);
    expect(productos.map((p) => p.id)).toEqual(['uno', 'dos', 'tres']);
    expect(moneda(18000)).toBe('COP 18.000');
    expect(moneda(4200)).toBe('COP 4.200');
  });
});
