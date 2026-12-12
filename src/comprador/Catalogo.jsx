import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIAS, PRODUCTOS, categoriaNombre, filtrarProductos } from './catalogo';
import { Ficha, Icono, MarcoComprador } from './comun';

const municipios = [...new Set(PRODUCTOS.map((producto) => producto.municipio))].sort();

export default function Catalogo() {
  const [parametros, establecerParametros] = useSearchParams();
  const q = parametros.get('q') ?? '';
  const categoria = parametros.get('categoria') ?? '';
  const disponibles = parametros.get('disponibles') === 'si';
  const municipio = parametros.get('municipio') ?? '';
  const minimo = parametros.get('minimo') ?? '';
  const maximo = parametros.get('maximo') ?? '';
  const orden = parametros.get('orden') ?? '';
  const productos = filtrarProductos(PRODUCTOS, { q, categoria, disponibles, municipio, minimo, maximo, orden });

  function cambiar(clave, valor) {
    const siguiente = new URLSearchParams(parametros);
    if (valor) siguiente.set(clave, valor);
    else siguiente.delete(clave);
    establecerParametros(siguiente, { replace: true });
  }

  return <MarcoComprador titulo="Catálogo" volver="/">
    <nav className="comprador-ruta nota" aria-label="Ubicación"><Link to="/">Inicio</Link><span aria-hidden="true">/</span><span aria-current="page">Catálogo</span></nav>
    <h1 className="titulo">Catálogo de productos</h1>
    <form className="comprador-buscar comprador-buscar-catalogo" role="search" onSubmit={(e) => e.preventDefault()}>
      <label className="comprador-oculto" htmlFor="catalogo-q">Buscar producto o productor</label>
      <div className="comprador-buscar-campo"><Icono nombre="search" /><input id="catalogo-q" type="search" value={q} placeholder="Buscar producto o productor" onChange={(e) => cambiar('q', e.target.value)} /></div>
    </form>
    <ul className="chips comprador-filtro-movil" aria-label="Categoría de productos">
      {[{ id: '', nombre: 'Todas' }, ...CATEGORIAS].map((item) => <li key={item.id}><button type="button" className={`chip ${categoria === item.id ? 'activo' : ''}`} aria-pressed={categoria === item.id} onClick={() => cambiar('categoria', item.id)}>{item.nombre}</button></li>)}
    </ul>
    <div className="comprador-layout-catalogo">
      <details className="tarjeta comprador-filtros" open>
        <summary className="cuerpo-fuerte">Filtros</summary>
        <div className="comprador-filtros-cuerpo">
          <fieldset className="comprador-categorias-filtro">
            <legend className="etiqueta">Categoría</legend>
            {[{ id: '', nombre: 'Todas' }, ...CATEGORIAS].map((item) => <label className="cuerpo-s" key={item.id}><input type="radio" name="categoria" checked={categoria === item.id} onChange={() => cambiar('categoria', item.id)} /> {item.nombre}</label>)}
          </fieldset>
          <label className="cuerpo-s comprador-solo"><input type="checkbox" checked={disponibles} onChange={(e) => cambiar('disponibles', e.target.checked ? 'si' : '')} /> Solo disponibles</label>
          <div className="campo"><label htmlFor="municipio">Municipio</label><select id="municipio" value={municipio} onChange={(e) => cambiar('municipio', e.target.value)}>
            <option value="">Todos</option>{municipios.map((item) => <option key={item}>{item}</option>)}
          </select></div>
          <div className="comprador-precio-filtro">
            <p className="etiqueta">Precio (COP)</p>
            <div className="campo"><label htmlFor="minimo">Mínimo</label><input id="minimo" type="number" min="0" value={minimo} placeholder="0" onChange={(e) => cambiar('minimo', e.target.value)} /></div>
            <div className="campo"><label htmlFor="maximo">Máximo</label><input id="maximo" type="number" min="0" value={maximo} onChange={(e) => cambiar('maximo', e.target.value)} /></div>
          </div>
          <button className="boton boton-secundario" type="button" onClick={() => establecerParametros({}, { replace: true })}>Limpiar filtros</button>
        </div>
      </details>
      <section className="comprador-seccion" aria-label="Resultados">
        <div className="entre comprador-orden">
          <p className="cuerpo-s t-medio" role="status">{productos.length} {productos.length === 1 ? 'producto encontrado' : 'productos encontrados'}{categoria ? ` · ${categoriaNombre(categoria)}` : ''}</p>
          <div className="campo"><label className="comprador-oculto" htmlFor="orden-productos">Ordenar productos</label>
            <select id="orden-productos" value={orden} onChange={(e) => cambiar('orden', e.target.value)}>
              <option value="">Ordenar productos</option><option value="precio-asc">Menor precio</option><option value="precio-desc">Mayor precio</option>
            </select></div>
        </div>
        {productos.length ? <ul className="comprador-rejilla comprador-resultados">
          {productos.map((producto) => <li key={producto.id}><Ficha producto={producto} /></li>)}
        </ul> : <p className="aviso aviso-marca cuerpo-s">No hay productos que coincidan. Prueba con otra búsqueda o cambia los filtros.</p>}
      </section>
    </div>
  </MarcoComprador>;
}
