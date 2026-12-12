import Productor, { Kpi } from './Productor';
import { solicitudesProductor } from './solicitudesDatos';

const semanas = [6, 9, 8, 12, 10, 15];
const estados = [
  { nombre: 'Confirmadas', total: 36, color: 'var(--marca-primario)' },
  { nombre: 'Pendientes', total: 8, color: 'var(--estado-aviso)' },
  { nombre: 'Canceladas', total: 4, color: 'var(--estado-error)' },
];

export default function Reportes() {
  const pendientes = solicitudesProductor().filter(solicitud => solicitud.estado === 'pendiente').length;

  return (
    <Productor pendientes={pendientes}>
      <div className="entre cabecera-productor">
        <div><h1 className="display">Reportes y actividad</h1><p className="cuerpo-s t-medio">Consulta el comportamiento de tus productos y solicitudes.</p></div>
        <span className="insignia cuenta-activa">● Cuenta activa</span>
      </div>
      <div className="kpis kpis-reportes">
        <Kpi etiqueta="Solicitudes recibidas" valor="48" nota="+12 % frente al periodo anterior" />
        <Kpi etiqueta="Solicitudes confirmadas" valor="36" nota="75 % de confirmación" />
        <Kpi etiqueta="Producto más consultado" valor="Tomate" nota="Hortaliza destacada" />
        <Kpi etiqueta="Valor solicitado" valor="$2.850.000" nota="Valor estimado" />
      </div>
      <div className="dos-columnas panel-reportes">
        <section className="tarjeta">
          <h2 className="subtitulo">Solicitudes por semana</h2>
          <div className="grafico" role="img" aria-label={semanas.map((valor, indice) => `Semana ${indice + 1}: ${valor} solicitudes`).join('. ')}>
            {semanas.map((valor, indice) => <div className="col" key={indice}><div className="barra suave" style={{ height: `${100 * valor / Math.max(...semanas)}%` }} /><span className="eje">S{indice + 1}</span></div>)}
          </div>
        </section>
        <section className="tarjeta">
          <h2 className="subtitulo">Estado de solicitudes</h2>
          <ul className="leyenda">
            {estados.map(({ nombre, total, color }) => <li key={nombre}><span className="punto-leyenda" style={{ backgroundColor: color }} aria-hidden="true" /><span>{nombre}</span><strong>{total}</strong></li>)}
          </ul>
        </section>
      </div>
      <div className="aviso aviso-marca lectura-reportes"><h2 className="subtitulo">Lectura de resultados</h2><p className="cuerpo-s t-medio">Con estos datos de ejemplo puedes identificar los productos que generan más interés y revisar el estado de las solicitudes.</p></div>
    </Productor>
  );
}
