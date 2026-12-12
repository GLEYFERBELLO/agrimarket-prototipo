export const CLAVE_SOLICITUDES = 'agrimarket.solicitudes.v1';
export const ESTADOS = ['pendiente', 'aceptada', 'rechazada'];

export function normalizarTelefono(valor) {
  const limpio = String(valor ?? '').replace(/[\s()+.-]/g, '');
  return limpio.length === 12 && limpio.startsWith('57') ? limpio.slice(2) : limpio;
}

export function telefonoValido(valor) {
  return /^\d{10}$/.test(normalizarTelefono(valor));
}

export function leerSolicitudes(almacen = window.localStorage) {
  const contenido = almacen.getItem(CLAVE_SOLICITUDES);
  if (!contenido) return [];
  try {
    const solicitudes = JSON.parse(contenido);
    return Array.isArray(solicitudes) ? solicitudes : [];
  } catch {
    return [];
  }
}

export function guardarSolicitud(producto, datos, almacen = window.localStorage) {
  const cantidad = Number(datos.cantidad);
  const nombre = datos.nombre.trim();
  const ubicacion = datos.ubicacion.trim();
  const telefono = normalizarTelefono(datos.telefono);
  if (!nombre || !ubicacion || !telefonoValido(telefono)
      || !Number.isInteger(cantidad) || cantidad < 1 || cantidad > producto.stock
      || !['finca', 'punto'].includes(datos.entrega)) {
    throw new Error('Revisa la cantidad y tus datos de contacto.');
  }
  const solicitud = {
    id: `AGM-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    productoId: producto.id,
    producto: producto.nombre,
    productor: producto.productor,
    cantidad,
    unidad: producto.unidad,
    total: cantidad * producto.precio,
    nombre,
    telefono,
    ubicacion,
    entrega: datos.entrega,
    estado: 'pendiente',
    fecha: new Date().toISOString(),
  };
  almacen.setItem(CLAVE_SOLICITUDES, JSON.stringify([solicitud, ...leerSolicitudes(almacen)]));
  return solicitud;
}

export function buscarSolicitudes(consulta, almacen = window.localStorage) {
  const referencia = consulta.trim().toUpperCase();
  const telefono = normalizarTelefono(referencia);
  const esTelefono = telefonoValido(telefono);
  if (!referencia) return [];
  return leerSolicitudes(almacen).filter((item) =>
    item.id === referencia || (esTelefono && item.telefono === telefono));
}

export function actualizarEstado(id, estado, almacen = window.localStorage) {
  if (!ESTADOS.includes(estado)) return false;
  const solicitudes = leerSolicitudes(almacen);
  if (!solicitudes.some((item) => item.id === id)) return false;
  const siguiente = solicitudes.map((item) => item.id === id ? { ...item, estado } : item);
  almacen.setItem(CLAVE_SOLICITUDES, JSON.stringify(siguiente));
  return true;
}
