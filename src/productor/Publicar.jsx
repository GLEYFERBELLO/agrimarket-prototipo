import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Productor, { formatoPesos } from './Productor';
import { categorias, guardarProducto, unidades } from './inventarioDatos';
import { solicitudesProductor } from './solicitudesDatos';

const pasos = ['Datos del producto', 'Precio y cantidad', 'Foto'];
const camposIniciales = { nombre: '', categoria: categorias[0], descripcion: '', precio: '', cantidad: '', unidad: 'kg', foto: '' };

export default function Publicar() {
  const [paso, cambiarPaso] = useState(0);
  const [producto, cambiarProducto] = useState(camposIniciales);
  const [aviso, cambiarAviso] = useState('');
  const [cargando, cambiarCarga] = useState(false);
  const navegar = useNavigate();
  const pendientes = solicitudesProductor().filter(solicitud => solicitud.estado === 'pendiente').length;

  function actualizar(campo, valor) {
    cambiarProducto(actual => ({ ...actual, [campo]: valor }));
  }

  function seleccionarFoto(evento) {
    const archivo = evento.target.files?.[0];
    cambiarAviso('');
    if (!archivo) return;
    if (!/^image\/(jpeg|png|webp|gif)$/.test(archivo.type) || archivo.size > 1_500_000) {
      cambiarAviso('Selecciona una imagen JPG, PNG, WebP o GIF de hasta 1,5 MB.');
      evento.target.value = '';
      return;
    }
    const lector = new FileReader();
    cambiarCarga(true);
    lector.onload = () => { actualizar('foto', String(lector.result)); cambiarCarga(false); };
    lector.onerror = () => { cambiarAviso('No se pudo abrir la foto. Prueba con otro archivo.'); cambiarCarga(false); };
    lector.readAsDataURL(archivo);
  }

  function continuar(evento) {
    evento.preventDefault();
    if (paso === 0 && !producto.nombre.trim()) {
      cambiarAviso('Escribe el nombre del producto.');
      return;
    }
    if (paso < pasos.length - 1) {
      cambiarAviso('');
      cambiarPaso(paso + 1);
      return;
    }
    if (cargando) return;
    guardarProducto({ ...producto, id: window.crypto.randomUUID(), nombre: producto.nombre.trim(), precio: Number(producto.precio), cantidad: Number(producto.cantidad), activo: Number(producto.cantidad) > 0 });
    navegar('/gestion');
  }

  return (
    <Productor pendientes={pendientes}>
      <h1 className="display cabecera-productor">Publicar producto</h1>
      <ol className="chips pasos-publicacion">{pasos.map((texto, indice) => <li key={texto}><span className={`chip${indice === paso ? ' activo' : ''}`} aria-current={indice === paso ? 'step' : undefined}>{indice + 1}. {texto}</span></li>)}</ol>
      <form className="tarjeta formulario-publicar" onSubmit={continuar}>
        <h2 className="subtitulo">{paso + 1}. {pasos[paso]}</h2>
        {paso === 0 && (
          <>
            <div className="campo"><label htmlFor="publicar-nombre">Nombre del producto</label><input id="publicar-nombre" placeholder="Ej. Tomate chonto" value={producto.nombre} onChange={evento => actualizar('nombre', evento.target.value)} required /></div>
            <div className="campo"><label htmlFor="publicar-categoria">Categoría</label><select id="publicar-categoria" value={producto.categoria} onChange={evento => actualizar('categoria', evento.target.value)}>{categorias.map(categoria => <option key={categoria}>{categoria}</option>)}</select></div>
            <div className="campo"><label htmlFor="publicar-descripcion">Descripción</label><textarea id="publicar-descripcion" rows="3" value={producto.descripcion} onChange={evento => actualizar('descripcion', evento.target.value)} /></div>
          </>
        )}
        {paso === 1 && (
          <>
            <div className="campos-par">
              <div className="campo"><label htmlFor="publicar-precio">Precio (COP)</label><input id="publicar-precio" type="number" min="1" step="1" inputMode="numeric" value={producto.precio} onChange={evento => actualizar('precio', evento.target.value)} required /></div>
              <div className="campo"><label htmlFor="publicar-cantidad">Cantidad disponible</label><input id="publicar-cantidad" type="number" min="0" step="1" inputMode="numeric" value={producto.cantidad} onChange={evento => actualizar('cantidad', evento.target.value)} required /></div>
            </div>
            <fieldset className="unidades-productor">
              <legend className="etiqueta">Se vende por</legend>
              <ul className="chips">{unidades.map(unidad => <li key={unidad}><button className={`chip${producto.unidad === unidad ? ' activo' : ''}`} type="button" aria-pressed={producto.unidad === unidad} onClick={() => actualizar('unidad', unidad)}>{unidad === 'lb' ? 'libra' : unidad}</button></li>)}</ul>
              {producto.precio && <p className="nota t-medio">Se mostrará como: {formatoPesos(Number(producto.precio))} / {producto.unidad}</p>}
            </fieldset>
          </>
        )}
        {paso === 2 && (
          <>
            <div className="aviso aviso-marca foto-publicacion">
              {producto.foto ? <img src={producto.foto} alt={`Vista previa de ${producto.nombre}`} /> : <strong>Elige una foto del producto</strong>}
              <p className="nota t-medio">JPG, PNG, WebP o GIF · hasta 1,5 MB.</p>
            </div>
            <div className="campo"><label htmlFor="publicar-foto">Archivo (opcional)</label><input id="publicar-foto" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={seleccionarFoto} /></div>
          </>
        )}
        {aviso && <p className="aviso aviso-atencion cuerpo-s" role="alert">{aviso}</p>}
        <div className="acciones-productor">
          {paso === 0 ? <Link className="boton boton-secundario" to="/panel">Atrás</Link> : <button className="boton boton-secundario" type="button" onClick={() => { cambiarAviso(''); cambiarPaso(paso - 1); }}>Atrás</button>}
          <button className="boton boton-primario" type="submit" disabled={cargando}>{paso === pasos.length - 1 ? 'Publicar producto' : 'Siguiente'}</button>
        </div>
      </form>
    </Productor>
  );
}
