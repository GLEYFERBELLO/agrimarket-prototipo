import { Link, useLocation } from 'react-router-dom';
import './productor.css';

const secciones = [
  { ruta: '/panel', texto: 'Resumen' },
  { ruta: '/gestion', texto: 'Mis productos', alterna: '/publicar' },
  { ruta: '/solicitudes', texto: 'Solicitudes' },
  { ruta: '/reportes', texto: 'Reportes' },
];

export default function Productor({ children, pendientes, portada = false }) {
  const { pathname, search } = useLocation();
  const enPerfil = pathname === '/panel' && new URLSearchParams(search).get('seccion') === 'perfil';

  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      {portada && <BarraPortada />}
      <div className={`panel panel-productor${portada ? ' portada-productor' : ''}`}>
        <nav className="lateral" aria-label="Menú del productor">
          <MarcaProductor to="/panel" detalle={!portada} />
          <ul>
            {secciones.map(({ ruta, texto, alterna }) => {
              const activa = !enPerfil && (pathname === ruta || pathname === alterna);
              return (
                <li key={ruta}>
                  <Link to={ruta} aria-current={activa ? 'page' : undefined}>
                    <span className="punto" aria-hidden="true" />{texto}
                    {ruta === '/solicitudes' && pendientes > 0 && <span className="insignia insignia-exito">{pendientes}</span>}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link to="/panel?seccion=perfil" aria-current={enPerfil ? 'page' : undefined}>
                <span className="punto" aria-hidden="true" />Perfil
              </Link>
            </li>
          </ul>
        </nav>
        <main id="contenido" className="ancho" tabIndex={-1}>{children}</main>
      </div>
    </>
  );
}

export function MarcaProductor({ to = '/', detalle = true }) {
  return (
    <Link className="marca marca-productor" to={to}>
      <span className="logo" aria-hidden="true">A</span>
      <span>AgriMarket{detalle && <small>Mercado directo del campo</small>}</span>
    </Link>
  );
}

function BarraPortada() {
  return (
    <>
      <header className="barra barra-portada-productor">
        <div>
          <MarcaProductor to="/panel" detalle={false} />
          <nav aria-label="Accesos del productor">
            <Link to="/catalogo">Explorar</Link><Link to="/gestion">Productos</Link><Link to="/solicitudes">Solicitudes</Link>
          </nav>
          <Link className="identidad-productor" to="/panel?seccion=perfil"><span className="insignia insignia-exito">Productor</span> Elena Rojas <span aria-hidden="true">⌄</span></Link>
        </div>
      </header>
      <div className="franja-productor"><p>▤ Productor / Finca El Porvenir</p></div>
    </>
  );
}

export function Kpi({ etiqueta, valor, nota, variante }) {
  return (
    <div className={`kpi${variante ? ` kpi-${variante}` : ''}`}>
      <p className="cuerpo-s t-medio">{etiqueta}</p>
      <p className="valor margen-cero">{valor}</p>
      {nota && <p className="nota t-medio">{nota}</p>}
    </div>
  );
}

export function EstadoProducto({ activo }) {
  return <span className={`insignia insignia-${activo ? 'exito' : 'neutra'}`}>{activo ? 'Activo' : 'Agotado'}</span>;
}

export function TablaProductos({ productos, titulo, incluyeCategoria, editar, alternar }) {
  return (
    <table>
      <caption className={incluyeCategoria ? 'nota t-medio inventario-caption' : undefined}>{titulo}</caption>
      <thead>
        <tr>{['Producto', ...(incluyeCategoria ? ['Categoría'] : []), 'Precio', 'Stock', 'Estado', 'Acciones'].map(texto => <th key={texto} scope="col">{texto}</th>)}</tr>
      </thead>
      <tbody>
        {!productos.length && <tr><td colSpan={incluyeCategoria ? 6 : 5}>No encontramos productos.</td></tr>}
        {productos.map(producto => (
          <tr key={producto.id}>
            <td data-col="Producto">
              {!incluyeCategoria ? (
                <span className="producto inventario-producto">
                  {producto.foto
                    ? <img className="miniatura" src={producto.foto} alt="" />
                    : <span className="miniatura" aria-hidden="true" />}
                  <span><strong className="cuerpo-fuerte">{producto.nombre}</strong><span className="nota t-medio">La Ceja · {producto.categoria}</span></span>
                </span>
              ) : <strong className="cuerpo-fuerte">{producto.nombre}</strong>}
            </td>
            {incluyeCategoria && <td data-col="Categoría" className="cuerpo-s t-medio">{producto.categoria}</td>}
            <td data-col="Precio" className="cuerpo-s t-medio">{formatoPesos(producto.precio)} / {producto.unidad}</td>
            <td data-col="Stock" className="cuerpo-s t-medio">{producto.cantidad ? `${producto.cantidad} ${producto.unidad === 'unidad' ? 'und' : producto.unidad}` : 0}</td>
            <td data-col="Estado"><EstadoProducto activo={producto.activo} /></td>
            <td>
              <span className="fila-acciones">
                {editar
                  ? <button className="accion-texto" type="button" onClick={() => editar(producto)} aria-label={`Editar ${producto.nombre}`}>Editar</button>
                  : <Link to={`/gestion?editar=${encodeURIComponent(producto.id)}`} aria-label={`Editar ${producto.nombre}`}>Editar</Link>}
                <button className="accion-texto" type="button" onClick={() => alternar(producto)} aria-label={`${producto.activo ? 'Marcar agotado' : 'Reactivar'}: ${producto.nombre}`}>
                  {producto.activo ? 'Marcar agotado' : 'Reactivar'}
                </button>
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const pesos = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

export function formatoPesos(valor) {
  return `$${pesos.format(valor)}`;
}
