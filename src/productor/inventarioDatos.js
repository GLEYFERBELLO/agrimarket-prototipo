import aguacate from '../comprador/recursos/aguacate.webp';
import tomate from '../comprador/recursos/tomate.webp';
import lechuga from './recursos/lechuga.webp';
import zanahoria from '../comprador/recursos/zanahoria.webp';
import mora from '../comprador/recursos/mora.webp';

const claveInventario = 'agrimarket.inventario';

export const categorias = ['Hortalizas', 'Verduras', 'Hierbas', 'Frutas', 'Tubérculos', 'Granos'];
export const unidades = ['kg', 'lb', 'unidad', 'atado'];

const productosIniciales = [
  { id: 'aguacate-hass', nombre: 'Aguacate Hass', categoria: 'Frutas', precio: 8500, cantidad: 48, unidad: 'kg', activo: true, foto: aguacate },
  { id: 'tomates', nombre: 'Tomates', categoria: 'Hortalizas', precio: 4200, cantidad: 32, unidad: 'kg', activo: true, foto: tomate },
  { id: 'lechuga', nombre: 'Lechuga', categoria: 'Hortalizas', precio: 2500, cantidad: 0, unidad: 'atado', activo: false, foto: lechuga },
  { id: 'tomate-chonto', nombre: 'Tomate chonto', categoria: 'Hortalizas', precio: 4500, cantidad: 35, unidad: 'kg', activo: true, foto: tomate, descripcion: 'Cosecha de esta semana. Se vende por kilo.' },
  { id: 'cebolla-larga', nombre: 'Cebolla larga', categoria: 'Hortalizas', precio: 2800, cantidad: 18, unidad: 'kg', activo: true },
  { id: 'mora-fresca', nombre: 'Mora fresca', categoria: 'Frutas', precio: 5500, cantidad: 12, unidad: 'kg', activo: true, foto: mora },
  { id: 'papa-criolla', nombre: 'Papa criolla', categoria: 'Tubérculos', precio: 3200, cantidad: 0, unidad: 'kg', activo: false },
  { id: 'zanahoria', nombre: 'Zanahoria', categoria: 'Hortalizas', precio: 3000, cantidad: 28, unidad: 'kg', activo: true, foto: zanahoria },
  { id: 'frijol-cargamanto', nombre: 'Fríjol cargamanto', categoria: 'Granos', precio: 7500, cantidad: 12, unidad: 'lb', activo: true },
];

let inventarioLocal = productosIniciales;
let almacenarEnMemoria = false;

export function leerInventario() {
  if (almacenarEnMemoria) return inventarioLocal;
  try {
    const guardado = JSON.parse(window.localStorage.getItem(claveInventario));
    return Array.isArray(guardado) ? guardado : productosIniciales;
  } catch {
    return inventarioLocal;
  }
}

export function guardarProducto(producto) {
  const anteriores = leerInventario();
  const existe = anteriores.some(item => item.id === producto.id);
  inventarioLocal = existe ? anteriores.map(item => item.id === producto.id ? producto : item) : [producto, ...anteriores];

  try {
    window.localStorage.setItem(claveInventario, JSON.stringify(inventarioLocal));
  } catch { almacenarEnMemoria = true; }
  return inventarioLocal;
}
