import { Link, useParams } from 'react-router-dom';
import { PRODUCTOS, categoriaNombre, moneda } from './catalogo';
import { Ficha, MarcoComprador } from './comun';

export default function Producto() {
  const { id } = useParams();
  const producto = PRODUCTOS.find((item) => item.id === id);
  if (!producto) return <MarcoComprador titulo="Producto no disponible" volver="/catalogo">
    <h1 className="titulo">Producto no disponible</h1><p className="cuerpo-s">No encontramos el producto que estás buscando.</p>
    <Link className="boton boton-primario comprador-enlace-accion" to="/catalogo">Volver al catálogo</Link>
  </MarcoComprador>;

  const relacionados = PRODUCTOS.filter((item) => item.id !== id && item.stock > 0).slice(0, 4);
  return <MarcoComprador titulo={producto.nombre} volver="/catalogo">
    <nav className="comprador-ruta nota" aria-label="Ubicación">
      <Link to="/">Inicio</Link><span aria-hidden="true">/</span><Link to="/catalogo">Catálogo</Link><span aria-hidden="true">/</span><span aria-current="page">{producto.nombre}</span>
    </nav>
    <section className="comprador-detalle" aria-label="Detalle del producto">
      {producto.imagen ? <img className="foto-grande comprador-detalle-foto" src={producto.imagen} alt={producto.nombre} width="480" height="360" />
        : <p className="foto-grande comprador-detalle-foto comprador-sin-foto nota t-medio">Fotografía no disponible</p>}
      <div className="comprador-seccion">
        <p className="comprador-detalle-insignias"><span className={`insignia ${producto.stock > 0 ? 'insignia-exito' : 'insignia-neutra'}`}>{producto.stock > 0 ? 'Disponible hoy' : 'Agotado'}</span>
          <Link className="insignia insignia-neutra" to={`/catalogo?categoria=${producto.categoria}`}>{categoriaNombre(producto.categoria)}</Link></p>
        <h1 className="titulo">{producto.nombre}</h1>
        <dl className="tarjeta comprador-datos-precio">
          <div><dt className="nota t-medio">Precio</dt><dd className="cuerpo-fuerte">{moneda(producto.precio)} / {producto.unidad}</dd></div>
          <div><dt className="nota t-medio">Disponible</dt><dd className="cuerpo-fuerte">{producto.stock} {producto.unidad}</dd></div>
          <div><dt className="nota t-medio">Se vende por</dt><dd className="cuerpo-fuerte">{producto.unidad}</dd></div>
        </dl>
        <div><h2 className="cuerpo-fuerte">Descripción</h2><p className="cuerpo-s t-medio">{producto.descripcion}</p></div>
        <div className="tarjeta producto"><span className="comprador-avatar" aria-hidden="true">{producto.productor.split(' ').slice(0, 2).map((parte) => parte[0]).join('')}</span>
          <span><strong className="cuerpo-fuerte">{producto.productor}</strong><br /><span className="nota t-medio">Productor · {producto.municipio}, Antioquia</span></span>
        </div>
        {producto.stock > 0 && <div className="comprador-detalle-accion">
          <Link className="boton boton-primario boton-bloque" to={`/solicitud/${producto.id}`}>Solicitar compra</Link>
          <p className="nota t-medio">Sin pagos por adelantado</p>
        </div>}
      </div>
    </section>
    <section className="comprador-seccion" aria-labelledby="similares">
      <h2 className="subtitulo" id="similares">Descubre otros productos locales</h2>
      <ul className="comprador-rejilla">{relacionados.map((item) => <li key={item.id}><Ficha producto={item} /></li>)}</ul>
    </section>
  </MarcoComprador>;
}
