import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CATEGORIAS, PRODUCTOS } from './catalogo';
import { Ficha, Icono, MarcoComprador } from './comun';
import cosecha from './recursos/cosecha.webp';

export default function Inicio() {
  const navegar = useNavigate();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash !== '#categorias') return;
    const irACategorias = window.requestAnimationFrame(() => {
      document.getElementById('categorias')?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(irACategorias);
  }, [hash]);

  function enviarBusqueda(evento, destino, campo) {
    evento.preventDefault();
    const texto = String(new FormData(evento.currentTarget).get(campo) ?? '').trim();
    navegar(texto ? `${destino}?${new URLSearchParams({ [campo]: texto })}` : destino);
  }

  return <MarcoComprador titulo="Inicio" clase="comprador-inicio" portada>
    <section className="comprador-hero">
      <div className="comprador-hero-datos">
        <p className="comprador-hero-tipo"><Icono nombre="leaf" /> Cultivado cerca de ti, seleccionado para ti</p>
        <h1>Productos frescos, directo del productor</h1>
        <p className="cuerpo-s">Conoce a los productores locales y lleva a tu mesa los productos más frescos de Antioquia. Sin intermediarios ni comisiones de la plataforma.</p>
        <form className="comprador-buscar" role="search" onSubmit={(e) => enviarBusqueda(e, '/catalogo', 'q')}>
          <label className="comprador-oculto" htmlFor="inicio-busqueda">Buscar producto o productor</label>
          <div className="comprador-buscar-campo">
            <Icono nombre="search" /><input type="search" name="q" id="inicio-busqueda" placeholder="Aguacates, huevos, café…" />
          </div>
          <button className="boton boton-primario" type="submit">Buscar</button>
        </form>
        <p className="nota">Explora aguacates Hass, huevos de gallinas camperas y más.</p>
      </div>
      <img className="comprador-hero-foto" src={cosecha} alt="Caja de cosecha fresca frente a las montañas de Antioquia" width="222" height="175" />
    </section>

    <section className="comprador-seccion" id="categorias" aria-labelledby="titulo-categorias">
      <h2 className="subtitulo" id="titulo-categorias">Compra la cosecha</h2>
      <ul className="comprador-rejilla">
        {CATEGORIAS.map((item) => <li key={item.id}>
          <Link className="tarjeta comprador-categoria" to={`/catalogo?categoria=${item.id}`}>
            <Icono nombre={item.signo} /><span><strong>{item.nombre}</strong><span className="nota t-medio">{item.detalle}</span></span>
          </Link>
        </li>)}
      </ul>
    </section>

    <section className="comprador-seccion" aria-labelledby="titulo-destacados">
      <div className="entre"><h2 className="subtitulo" id="titulo-destacados">Frescos directo de nuestros productores</h2>
        <Link className="cuerpo-s" to="/catalogo">Ver todo <span aria-hidden="true">→</span></Link>
      </div>
      <ul className="comprador-rejilla">
        {PRODUCTOS.filter((producto) => producto.stock > 0).map((producto) => <li key={producto.id}><Ficha producto={producto} /></li>)}
      </ul>
    </section>

    <section className="comprador-seguimiento" aria-labelledby="inicio-seguimiento">
      <div><h2 className="subtitulo" id="inicio-seguimiento">¿Ya guardaste tu solicitud?</h2>
        <p className="cuerpo-s">Consulta su estado sin crear una cuenta.</p>
      </div>
      <form className="comprador-buscar" onSubmit={(e) => enviarBusqueda(e, '/mis-solicitudes', 'codigo')}>
        <label className="comprador-oculto" htmlFor="inicio-codigo">Código de solicitud</label>
        <div className="comprador-buscar-campo"><input id="inicio-codigo" name="codigo" placeholder="Código de solicitud" maxLength="32" /></div>
        <button className="boton boton-secundario" type="submit">Consultar</button>
      </form>
    </section>

    <ul className="comprador-ventajas">
      <li><Icono nombre="shield" /><div><strong>Directamente del agricultor</strong><p className="nota t-medio">Conoce a quienes cultivan tus alimentos.</p></div></li>
      <li><Icono nombre="leaf" /><div><strong>Fresco, local y de temporada</strong><p className="nota t-medio">Encuentra productos de la región.</p></div></li>
      <li><Icono nombre="basket" /><div><strong>Sin comisiones de plataforma</strong><p className="nota t-medio">Acuerda la entrega y el pago con el productor.</p></div></li>
    </ul>
    <footer className="comprador-pie"><Link className="marca" to="/"><span className="logo comprador-logo"><Icono nombre="leaf" /></span> AgriMarket</Link><span className="nota t-medio">Cosechas locales. Conexiones justas.</span></footer>
  </MarcoComprador>;
}
