import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { moneda } from './catalogo';
import { MarcoComprador, UsuarioDemo } from './comun';
import { buscarSolicitudes, normalizarTelefono, telefonoValido } from './solicitudes';

const estados = {
  pendiente: { nombre: 'Pendiente', estilo: 'aviso', paso: 'Solicitud de demostración guardada en este navegador.' },
  aceptada: { nombre: 'Aceptada', estilo: 'exito', paso: 'Coordina el pago y la entrega con el productor.' },
  rechazada: { nombre: 'Rechazada', estilo: 'error', paso: 'Consulta otros productos en el catálogo.' },
};
const filtros = [{ id: '', nombre: 'Todas' }, { id: 'pendiente', nombre: 'Pendientes' }, { id: 'aceptada', nombre: 'Aceptadas' }, { id: 'rechazada', nombre: 'Rechazadas' }];
const fechaCorta = new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium' });

export default function MisSolicitudes() {
  const [parametros] = useSearchParams();
  const ubicacion = useLocation();
  const consultaInicial = parametros.get('codigo') ?? ubicacion.state?.consulta ?? '';
  const guardada = ubicacion.state?.guardada;
  const [texto, setTexto] = useState(consultaInicial);
  const [consulta, setConsulta] = useState(consultaInicial);
  const [resultados, setResultados] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setTexto(consultaInicial);
    setConsulta(consultaInicial);
    setFiltro('');
  }, [consultaInicial]);

  useEffect(() => {
    function cargar() {
      try {
        setResultados(consulta ? buscarSolicitudes(consulta) : []);
        setError('');
      } catch {
        setResultados([]);
        setError('El navegador no pudo consultar las solicitudes guardadas.');
      }
    }
    cargar();
    window.addEventListener('storage', cargar);
    window.addEventListener('focus', cargar);
    return () => {
      window.removeEventListener('storage', cargar);
      window.removeEventListener('focus', cargar);
    };
  }, [consulta]);

  function consultar(evento) {
    evento.preventDefault();
    const referencia = texto.trim();
    if (!/^AGM-[A-F\d]{8}$/i.test(referencia) && !telefonoValido(normalizarTelefono(referencia))) {
      setError('Ingresa el código que recibiste o un teléfono de 10 dígitos.');
      return;
    }
    setError('');
    setFiltro('');
    setConsulta(referencia);
  }

  const visibles = resultados.filter((item) => !filtro || item.estado === filtro);
  return <MarcoComprador titulo="Mis solicitudes" volver="/">
    <nav className="comprador-ruta nota" aria-label="Ubicación"><Link to="/">Inicio</Link><span aria-hidden="true">/</span><span aria-current="page">Mis solicitudes</span></nav>
    <h1 className="titulo">Mis solicitudes</h1>
    <p className="cuerpo-s t-medio">Revisa el estado de tus pedidos sin crear una cuenta.</p>
    {guardada && <p className="aviso aviso-exito cuerpo-s" role="status">Solicitud guardada. Tu código es <strong>{guardada}</strong>.</p>}
    <form className="tarjeta comprador-consulta" onSubmit={consultar}>
      <div><label className="cuerpo-fuerte" htmlFor="consulta">Consulta tus solicitudes</label><UsuarioDemo /></div>
      <div className="comprador-buscar">
        <div className="comprador-buscar-campo"><input id="consulta" type="search" value={texto} maxLength="32" required placeholder="Teléfono o código de solicitud" onChange={(e) => setTexto(e.target.value)} /></div>
        <button className="boton boton-primario" type="submit">Consultar</button>
      </div>
    </form>
    {error && <p className="comprador-error cuerpo-s" role="alert">{error}</p>}
    {consulta && <section className="comprador-seccion" aria-label="Resultados de la consulta">
      <div className="entre"><p className="cuerpo-s t-medio" role="status">{visibles.length} {visibles.length === 1 ? 'solicitud' : 'solicitudes'}</p>
        <ul className="chips" aria-label="Estado de las solicitudes">{filtros.map((item) => <li key={item.id}>
          <button type="button" className={`chip ${filtro === item.id ? 'activo' : ''}`} aria-pressed={filtro === item.id} onClick={() => setFiltro(item.id)}>{item.nombre}</button>
        </li>)}</ul>
      </div>
      {visibles.length ? <ul className="comprador-lista-solicitudes">
        {visibles.map((item) => {
          const estado = estados[item.estado] ?? estados.pendiente;
          return <li className="tarjeta comprador-fila-solicitud" key={item.id}>
            <div><strong className="cuerpo-fuerte">{item.producto}</strong><p className="nota t-medio">{item.id}</p></div>
            <p className="cuerpo-s">{item.cantidad} {item.unidad}<br /><span className="nota t-medio">{moneda(item.total)}</span></p>
            <p className="cuerpo-s t-medio">{item.productor}</p><time dateTime={item.fecha} className="nota t-medio">{fechaCorta.format(new Date(item.fecha))}</time>
            <span className={`insignia insignia-${estado.estilo}`}>{estado.nombre}</span>
            <p className="nota t-medio">{estado.paso}</p>
          </li>;
        })}
      </ul> : <p className="aviso aviso-marca cuerpo-s">No encontramos solicitudes. Revisa el código o el teléfono que usaste al guardarla.</p>}
    </section>}
    <Link className="boton boton-secundario comprador-enlace-accion" to="/catalogo">Seguir comprando</Link>
  </MarcoComprador>;
}
