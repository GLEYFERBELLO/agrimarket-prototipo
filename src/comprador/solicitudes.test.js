import { describe, expect, it } from 'vitest';
import { actualizarEstado, buscarSolicitudes, guardarSolicitud, leerSolicitudes, telefonoValido } from './solicitudes';

function navegadorFicticio() {
  const datos = new Map();
  return { getItem: (clave) => datos.get(clave) ?? null, setItem: (clave, valor) => datos.set(clave, valor) };
}

const producto = { id: 'aguacate-hass', nombre: 'Aguacates Hass', precio: 8500, unidad: 'kg', stock: 48, productor: 'Elena Rojas' };
const datos = { cantidad: '2', nombre: 'Persona de prueba', telefono: '+57 300 000 0000', ubicacion: 'Centro', entrega: 'finca' };

describe('compras guardadas en el dispositivo', () => {
  it('guarda una solicitud pendiente con el total y permite consultarla por teléfono o código', () => {
    const navegador = navegadorFicticio();
    const solicitud = guardarSolicitud(producto, datos, navegador);
    expect(solicitud).toMatchObject({ estado: 'pendiente', total: 17000, cantidad: 2, telefono: '3000000000' });
    expect(buscarSolicitudes('300 000 0000', navegador)).toEqual([solicitud]);
    expect(buscarSolicitudes(solicitud.id.toLowerCase(), navegador)).toEqual([solicitud]);
    expect(buscarSolicitudes('300 000 0001', navegador)).toEqual([]);
  });

  it('conserva el estado de la solicitud después de actualizarlo', () => {
    const navegador = navegadorFicticio();
    const solicitud = guardarSolicitud(producto, datos, navegador);
    expect(actualizarEstado(solicitud.id, 'aceptada', navegador)).toBe(true);
    expect(actualizarEstado(solicitud.id, 'desconocido', navegador)).toBe(false);
    expect(buscarSolicitudes(solicitud.id, navegador)[0].estado).toBe('aceptada');
  });

  it('rechaza los datos inválidos sin duplicar ni dejar una solicitud incompleta', () => {
    const navegador = navegadorFicticio();
    expect(() => guardarSolicitud(producto, { ...datos, cantidad: '49' }, navegador)).toThrow();
    expect(() => guardarSolicitud(producto, { ...datos, telefono: '123' }, navegador)).toThrow();
    expect(() => guardarSolicitud(producto, { ...datos, nombre: '  ' }, navegador)).toThrow();
    expect(telefonoValido('300 ABC 0000')).toBe(false);
    expect(leerSolicitudes(navegador)).toEqual([]);
  });
});
