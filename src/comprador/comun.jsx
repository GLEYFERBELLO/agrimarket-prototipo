import { Link, NavLink } from 'react-router-dom';
import { moneda } from './catalogo';
import './comprador.css';

const dibujos = {
  leaf: <><path d="M20 4c-9 0-14 5-14 10a5 5 0 0 0 5 5c5 0 10-5 9-15Z" /><path d="M4 21 14 11" /></>,
  apple: <><path d="M12 7c-2.5-2-7-1-8 2-1 4 2 9 4 11 1.5 1 2-.5 4-.5s3 1.5 4.5.5c2-2 5-7 4-11-1-3-5.5-4-8.5-2Z" /><path d="M12 7c0-2 1-3.5 3-4" /></>,
  carrot: <><path d="M4 20c3-1 9-4 12-7 2-2 0-6-2-7-3-1-5 2-10 14ZM14 7l4-4m-1 6 5-1M9 13l2 2" /></>,
  egg: <path d="M20 14a8 8 0 1 1-16 0C4 9 8 3 12 3s8 6 8 11Z" />,
  basket: <><path d="M3 10h18l-2 10H5l-2-10ZM8 10l4-7 4 7m-8 4 1 3m7-3-1 3" /></>,
  location: <><path d="M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  search: <><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4 4" /></>,
  arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
  shield: <><path d="M12 3 4 6v6c0 4 4 7 8 9 4-2 8-5 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
};

export function Icono({ nombre }) {
  return <svg viewBox="0 0 24 24" className="icono icono-s" aria-hidden="true">{dibujos[nombre]}</svg>;
}

export function MarcoComprador({ titulo, volver, clase = '', portada = false, children }) {
  return <>
    <a className="saltar" href="#contenido">Saltar al contenido</a>
    <header className="barra comprador-barra">
      <div className="comprador-barra-interior">
        <div className="comprador-marca-enlaces">
          {volver && <Link className="comprador-volver volver" to={volver} aria-label="Volver">←</Link>}
          <Link className="marca" to="/" aria-label="AgriMarket, inicio">
            <span className="logo comprador-logo"><Icono nombre="leaf" /></span><span>AgriMarket</span>
          </Link>
        </div>
        <nav className="barra-enlaces comprador-enlaces" aria-label="Compras">
          <NavLink to="/catalogo">Explorar</NavLink>
          <Link to="/#categorias">Categorías</Link>
          <NavLink to="/mis-solicitudes">Mis solicitudes</NavLink>
        </nav>
        <Link className="comprador-productor" to="/registro"><Icono nombre="leaf" /> Soy productor</Link>
      </div>
    </header>
    {portada && <div className="comprador-origen"><div><Icono nombre="location" /> Fresco de Antioquia · Directo de productores locales</div></div>}
    <main id="contenido" tabIndex="-1" className={`movil comprador-contenido ${clase}`} aria-label={titulo}>
      {children}
    </main>
  </>;
}

export function Ficha({ producto }) {
  const disponible = producto.stock > 0;
  return <Link className="tarjeta comprador-ficha" to={`/producto/${producto.id}`}>
    <div className="comprador-ficha-foto">
      {producto.imagen && <img src={producto.imagen} alt="" width="240" height="180" loading="lazy" />}
      <span className={`insignia ${disponible ? 'insignia-exito' : 'insignia-neutra'}`}>{disponible ? 'Disponible hoy' : 'Agotado'}</span>
    </div>
    <div className="comprador-ficha-datos">
      <span className="nota t-medio">{producto.municipio} · Antioquia</span>
      <strong className="cuerpo-fuerte">{producto.nombre}</strong>
      <span className="nota t-medio">{producto.productor}</span>
      <span className="comprador-ficha-precio">
        <span className="cuerpo-fuerte t-marca">{moneda(producto.precio)} <small className="nota t-medio">/ {producto.unidad}</small></span>
        <Icono nombre="arrow" />
      </span>
    </div>
  </Link>;
}

export function UsuarioDemo() {
  return <p className="nota t-medio">Demostración local. Usa datos ficticios. Las solicitudes se guardan en este navegador.</p>;
}
