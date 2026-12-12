import { actualizarEstado, leerSolicitudes } from '../comprador/solicitudes';

const claveDemostracion = 'agrimarket.estados-demostracion';
const ejemplos = [
  { id: 'muestra-1', nombre: 'María Teresa L.', producto: 'Tomate chonto', cantidad: 5, unidad: 'kg', total: 22500, ubicacion: 'Centro, Rionegro', entrega: 'finca', telefono: '3000000000' },
  { id: 'muestra-2', nombre: 'Luisa M.', producto: 'Aguacate Hass', cantidad: 3, unidad: 'kg', total: 25500, ubicacion: 'La Ceja', entrega: 'punto', telefono: '3000000000' },
  { id: 'muestra-3', nombre: 'Andrés G.', producto: 'Tomates', cantidad: 4, unidad: 'kg', total: 16800, ubicacion: 'El Carmen de Viboral', entrega: 'finca', telefono: '3000000000' },
];

let estadosDeMuestra = {};

function preferenciasDemostracion() {
  try { return JSON.parse(window.localStorage.getItem(claveDemostracion)) || estadosDeMuestra; }
  catch { return estadosDeMuestra; }
}

export function solicitudesProductor() {
  const estadosGuardados = preferenciasDemostracion();
  let solicitudes = [];
  try { solicitudes = leerSolicitudes(); } catch { solicitudes = []; }
  return [...solicitudes, ...ejemplos.map(ejemplo => ({ ...ejemplo, estado: estadosGuardados[ejemplo.id] ?? 'pendiente' }))];
}

export function responderSolicitud(id, estado) {
  if (ejemplos.some(ejemplo => ejemplo.id === id)) {
    estadosDeMuestra = { ...preferenciasDemostracion(), [id]: estado };
    try { window.localStorage.setItem(claveDemostracion, JSON.stringify(estadosDeMuestra)); } catch { return true; }
    return true;
  }
  try { return actualizarEstado(id, estado); } catch { return false; }
}
