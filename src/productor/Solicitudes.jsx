import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { responderSolicitud, solicitudesProductor } from './solicitudesDatos';
import Productor, { formatoPesos } from './Productor';

const estados = { pendiente: 'Nueva', aceptada: 'Aceptada', rechazada: 'Rechazada' };
const variantes = { pendiente: 'aviso', aceptada: 'exito', rechazada: 'error' };

function nombreEntrega(entrega) {
  return entrega === 'finca' ? 'Recoger en la finca' : 'Punto acordado';
}

export default function Solicitudes() {
  const [parametros] = useSearchParams();
  const estado = Object.hasOwn(estados, parametros.get('estado')) ? parametros.get('estado') : 'pendiente';
  const [solicitudes, actualizar] = useState(solicitudesProductor);
  const [aviso, cambiarAviso] = useState('');
  const pendientes = solicitudes.filter(item => item.estado === 'pendiente').length;
  const visibles = solicitudes.filter(item => item.estado === estado);

  function responder(id, nuevoEstado) {
    if (!responderSolicitud(id, nuevoEstado)) {
      cambiarAviso('No se pudo guardar la respuesta. Intenta otra vez.');
      return;
    }
    actualizar(solicitudesProductor());
    cambiarAviso(nuevoEstado === 'aceptada' ? 'Solicitud aceptada.' : 'Solicitud rechazada.');
  }

  return (
    <Productor pendientes={pendientes}>
      <div className="cabecera-productor"><h1 className="display">Solicitudes recibidas</h1></div>
      <ul className="pestanas pestanas-solicitudes">
        <li><Link to="/solicitudes" aria-current={estado === 'pendiente' ? 'page' : undefined}>Nuevas ({pendientes})</Link></li>
        <li><Link to="/solicitudes?estado=aceptada" aria-current={estado === 'aceptada' ? 'page' : undefined}>Aceptadas</Link></li>
        <li><Link to="/solicitudes?estado=rechazada" aria-current={estado === 'rechazada' ? 'page' : undefined}>Rechazadas</Link></li>
      </ul>
      {aviso && <p className="aviso aviso-marca cuerpo-s" role="status">{aviso}</p>}
      {visibles.length === 0 && <div className="tarjeta">Todavía no tienes solicitudes en este estado.</div>}
      {visibles.map(solicitud => <DetalleSolicitud key={solicitud.id} solicitud={solicitud} responder={responder} />)}
      {estado === 'pendiente' && <div className="aviso aviso-exito"><strong className="cuerpo-fuerte">Al aceptar, el comprador verá el estado actualizado en la consulta.</strong></div>}
    </Productor>
  );
}

function DetalleSolicitud({ solicitud, responder }) {
  const { estado, nombre, producto, cantidad, unidad, total, ubicacion, entrega, telefono } = solicitud;
  const datos = [
    ['Producto', producto], ['Cantidad', `${cantidad} ${unidad}`], ['Total estimado', formatoPesos(total)],
    ['Ubicación', ubicacion], ['Entrega', nombreEntrega(entrega)], ['Contacto', estado === 'aceptada' ? telefono : `${telefono.slice(0, 3)} *** ${telefono.slice(-4)}`],
  ];
  const fecha = solicitud.fecha ? new Date(solicitud.fecha).toLocaleDateString('es-CO') : 'Solicitud de ejemplo';

  return (
    <article className="tarjeta detalle-solicitud">
      <div className="entre">
        <div className="producto solicitante"><span className="miniatura" aria-hidden="true" /><div><strong className="cuerpo-fuerte">{nombre}</strong><p className="nota t-medio">{fecha}</p></div></div>
        <span className={`insignia insignia-${variantes[estado]}`}>{estados[estado]}</span>
      </div>
      <dl className="datos">
        {datos.map(([etiqueta, valor]) => <div className="dato" key={etiqueta}><dt className="nota t-medio">{etiqueta}</dt><dd className="cuerpo-fuerte">{valor}</dd></div>)}
      </dl>
      {estado === 'pendiente' && <div className="acciones-productor"><button className="boton boton-secundario" type="button" onClick={() => responder(solicitud.id, 'rechazada')}>Rechazar</button><button className="boton boton-primario" type="button" onClick={() => responder(solicitud.id, 'aceptada')}>Aceptar solicitud</button></div>}
    </article>
  );
}
