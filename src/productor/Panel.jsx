import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Productor, { Kpi, TablaProductos } from './Productor';
import { guardarProducto, leerInventario } from './inventarioDatos';
import { solicitudesProductor } from './solicitudesDatos';

export default function Panel() {
  const [productos, cambiarProductos] = useState(leerInventario);
  const [params] = useSearchParams();
  const pendientes = solicitudesProductor().filter(solicitud => solicitud.estado === 'pendiente').length;
  const activos = productos.filter(producto => producto.activo).length;
  const enPerfil = params.get('seccion') === 'perfil';

  function alternar(producto) {
    cambiarProductos(guardarProducto({ ...producto, activo: !producto.activo }));
  }

  return (
    <Productor portada pendientes={pendientes}>
      {enPerfil ? (
        <section className="tarjeta perfil-productor">
          <h1 className="titulo">Perfil de productor</h1>
          <p>Elena Rojas</p><p>Finca El Porvenir · La Ceja, Antioquia</p>
          <Link className="boton boton-secundario" to="/panel">Volver al resumen</Link>
        </section>
      ) : (
        <>
          <div className="entre saludo-productor">
            <div><p className="nota t-marca">HOLA</p><h1 className="display">Elena</h1></div>
            <Link className="boton boton-primario" to="/publicar">+ Publicar producto</Link>
          </div>
          <div className="kpis kpis-resumen">
            <Kpi etiqueta="Productos activos" valor={activos} nota="Listos para el mercado" />
            <Kpi etiqueta="Solicitudes nuevas" valor={pendientes} nota="Esperan tu respuesta" />
            <Kpi etiqueta="Agotados" valor={productos.length - activos} nota="Revisa la disponibilidad" />
          </div>
          {pendientes > 0 && (
            <div className="aviso aviso-atencion entre aviso-resumen">
              <p className="cuerpo-s">{pendientes === 1 ? 'Una solicitud nueva espera respuesta' : `${pendientes} solicitudes nuevas esperan respuesta`}</p>
              <Link className="boton boton-secundario" to="/solicitudes">Ver solicitudes</Link>
            </div>
          )}
          <TablaProductos productos={productos.slice(0, 3)} titulo="Mis productos" alternar={alternar} />
        </>
      )}
      <Link className="aviso aviso-marca salir-productor" to="/login">↪ Salir</Link>
    </Productor>
  );
}
