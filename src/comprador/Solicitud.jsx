import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PRODUCTOS, moneda } from './catalogo';
import { MarcoComprador, UsuarioDemo } from './comun';
import { guardarSolicitud, telefonoValido } from './solicitudes';

function FormularioSolicitud({ producto }) {
  const [cantidad, setCantidad] = useState('1');
  const [entrega, setEntrega] = useState('finca');
  const [error, setError] = useState('');
  const navegar = useNavigate();
  const total = Math.max(0, Number(cantidad) || 0) * producto.precio;

  function guardar(evento) {
    evento.preventDefault();
    setError('');
    const formulario = evento.currentTarget;
    const datos = Object.fromEntries(new FormData(formulario));
    if (!telefonoValido(datos.telefono)) {
      setError('Escribe un teléfono de 10 dígitos.');
      formulario.elements.telefono.focus();
      return;
    }
    if (!datos.nombre.trim() || !datos.ubicacion.trim()) {
      const campo = !datos.nombre.trim() ? 'nombre' : 'ubicacion';
      setError('Completa el nombre y el barrio o ubicación.');
      formulario.elements[campo].focus();
      return;
    }
    try {
      const nueva = guardarSolicitud(producto, datos);
      navegar(`/mis-solicitudes?codigo=${nueva.id}`, { state: { guardada: nueva.id } });
    } catch {
      setError('Revisa la cantidad y que el navegador pueda guardar datos.');
    }
  }

  return <form className="comprador-solicitud" onSubmit={guardar}>
    <div className="comprador-seccion">
      <section className="tarjeta comprador-seccion" aria-labelledby="titulo-cantidad">
        <h2 className="cuerpo-fuerte" id="titulo-cantidad">1. Cantidad</h2>
        <div className="campo">
          <label htmlFor="cantidad">Cantidad solicitada</label>
          <div className="comprador-cantidad">
            <button className="boton boton-secundario" type="button" aria-label="Disminuir cantidad" onClick={() => setCantidad(String(Math.max(1, Number(cantidad) - 1)))} disabled={Number(cantidad) <= 1}>−</button>
            <input required name="cantidad" id="cantidad" type="number" min="1" max={producto.stock} step="1" value={cantidad} onChange={(e) => setCantidad(e.target.value)} aria-describedby="disponibilidad" />
            <button className="boton boton-secundario" type="button" aria-label="Aumentar cantidad" onClick={() => setCantidad(String(Math.min(producto.stock, Number(cantidad) + 1)))} disabled={Number(cantidad) >= producto.stock}>+</button>
            <span className="etiqueta">{producto.unidad}</span>
          </div>
          <p className="ayuda" id="disponibilidad">Disponible: {producto.stock} {producto.unidad}</p>
        </div>
      </section>
      <section className="tarjeta comprador-seccion" aria-labelledby="titulo-contacto">
        <h2 className="cuerpo-fuerte" id="titulo-contacto">2. Tus datos de contacto</h2>
        <UsuarioDemo />
        <div className="comprador-datos-contacto">
          <div className="campo"><label htmlFor="nombre">Nombre <span className="obligatorio" aria-hidden="true">*</span></label><input id="nombre" name="nombre" maxLength="80" placeholder="Tu nombre" required /></div>
          <div className="campo"><label htmlFor="telefono">Teléfono / WhatsApp <span className="obligatorio" aria-hidden="true">*</span></label>
            <input id="telefono" name="telefono" type="tel" inputMode="tel" maxLength="25" placeholder="300 000 0000" required aria-describedby="ayuda-contacto" />
            <p className="ayuda" id="ayuda-contacto">Con este número puedes consultar el estado después.</p>
          </div>
          <div className="campo comprador-contacto-ubicacion"><label htmlFor="ubicacion">Barrio o ubicación <span className="obligatorio" aria-hidden="true">*</span></label><input id="ubicacion" name="ubicacion" maxLength="100" placeholder="Ej. Centro, Rionegro" required /></div>
        </div>
      </section>
      <fieldset className="tarjeta comprador-entrega">
        <legend className="cuerpo-fuerte">3. ¿Cómo prefieres recibirlo?</legend>
        <label className="tarjeta"><input type="radio" name="entrega" value="finca" checked={entrega === 'finca'} onChange={(e) => setEntrega(e.target.value)} /> Recoger en la finca</label>
        <label className="tarjeta"><input type="radio" name="entrega" value="punto" checked={entrega === 'punto'} onChange={(e) => setEntrega(e.target.value)} /> Punto acordado con el productor</label>
      </fieldset>
    </div>
    <section className="tarjeta comprador-seccion comprador-resumen" aria-labelledby="titulo-resumen">
      <h2 id="titulo-resumen" className="subtitulo">Resumen</h2>
      <div className="producto">
        <img className="miniatura" src={producto.imagen} alt="" width="60" height="60" />
        <span><strong className="cuerpo-fuerte">{producto.nombre}</strong><br /><span className="nota t-medio">{producto.productor} · {producto.municipio}</span></span>
      </div>
      <dl className="comprador-valores">
        <div><dt>Precio</dt><dd>{moneda(producto.precio)} / {producto.unidad}</dd></div>
        <div><dt>Cantidad</dt><dd>{cantidad || '0'} {producto.unidad}</dd></div>
        <div className="cuerpo-fuerte"><dt>Total estimado</dt><dd><output htmlFor="cantidad">{moneda(total)}</output></dd></div>
      </dl>
      <p className="aviso aviso-atencion cuerpo-s">Guardar esta solicitud de prueba no tiene costo. Podrás consultarla en este navegador.</p>
      {error && <p className="comprador-error cuerpo-s" role="alert">{error}</p>}
      <button className="boton boton-primario boton-bloque" type="submit">Guardar solicitud</button>
    </section>
  </form>;
}

export default function Solicitud() {
  const { id } = useParams();
  const producto = PRODUCTOS.find((item) => item.id === id);
  if (!producto || producto.stock < 1) return <MarcoComprador titulo="Solicitud no disponible" volver="/catalogo">
    <h1 className="titulo">Solicitud no disponible</h1><p className="cuerpo-s">El producto no está disponible para compra.</p>
    <Link className="boton boton-primario comprador-enlace-accion" to="/catalogo">Volver al catálogo</Link>
  </MarcoComprador>;
  return <MarcoComprador titulo="Solicitar compra" volver={`/producto/${producto.id}`}>
    <nav className="comprador-ruta nota" aria-label="Ubicación">
      <Link to="/catalogo">Catálogo</Link><span aria-hidden="true">/</span><Link to={`/producto/${producto.id}`}>{producto.nombre}</Link><span aria-hidden="true">/</span><span aria-current="page">Solicitar compra</span>
    </nav>
    <h1 className="titulo">Solicitar compra</h1>
    <FormularioSolicitud key={producto.id} producto={producto} />
  </MarcoComprador>;
}
