import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Productor, { TablaProductos } from './Productor';
import { categorias, guardarProducto, leerInventario } from './inventarioDatos';
import { filtrarInventario } from './inventario';
import { solicitudesProductor } from './solicitudesDatos';

export default function Gestion() {
  const [parametros, cambiarParametros] = useSearchParams();
  const [inventario, cambiarInventario] = useState(leerInventario);
  const [busqueda, cambiarBusqueda] = useState('');
  const [estado, cambiarEstado] = useState('todos');
  const [categoria, cambiarCategoria] = useState('');
  const pendientes = solicitudesProductor().filter(solicitud => solicitud.estado === 'pendiente').length;
  const productoEditado = inventario.find(producto => producto.id === parametros.get('editar'));
  const productos = filtrarInventario(inventario, busqueda, estado).filter(producto => !categoria || producto.categoria === categoria);

  function guardar(producto) {
    cambiarInventario(guardarProducto(producto));
    cambiarParametros({}, { replace: true });
  }

  return (
    <Productor pendientes={pendientes}>
      <div className="entre cabecera-productor">
        <div><h1 className="display">Mis productos</h1><p className="cuerpo-s t-medio">Administra tu catálogo, precios y disponibilidad.</p></div>
        <div className="grupo-cuenta"><span className="insignia cuenta-activa">● Cuenta activa</span><Link className="boton boton-primario" to="/publicar">+ Agregar producto</Link></div>
      </div>
      <div className="tarjeta herramientas inventario-filtros">
        <div className="campo"><label htmlFor="busqueda-productor">Buscar producto</label><input id="busqueda-productor" type="search" placeholder="Nombre o categoría" value={busqueda} onChange={evento => cambiarBusqueda(evento.target.value)} /></div>
        <div className="campo"><label htmlFor="categoria-filtro">Categoría</label><select id="categoria-filtro" value={categoria} onChange={evento => cambiarCategoria(evento.target.value)}><option value="">Todas</option>{categorias.map(item => <option key={item}>{item}</option>)}</select></div>
        <div className="campo"><label htmlFor="estado-filtro">Estado</label><select id="estado-filtro" value={estado} onChange={evento => cambiarEstado(evento.target.value)}><option value="todos">Todos</option><option value="activos">Disponibles</option><option value="agotados">Agotados</option></select></div>
      </div>
      <TablaProductos productos={productos} titulo={`${productos.length} ${productos.length === 1 ? 'producto' : 'productos'} en tu catálogo`} incluyeCategoria
        editar={producto => cambiarParametros({ editar: producto.id })}
        alternar={producto => cambiarInventario(guardarProducto({ ...producto, activo: !producto.activo }))} />
      <section className="aviso aviso-marca edicion-producto">
        <h2 className="subtitulo">Edición del producto</h2>
        <p className="cuerpo-s t-medio">Actualiza el nombre, la categoría, el precio, la cantidad disponible y la descripción.</p>
        {productos.length > 0 && <button className="boton boton-primario" type="button" onClick={() => cambiarParametros({ editar: productos[0].id })}>Editar producto</button>}
      </section>
      {productoEditado && <Edicion key={productoEditado.id} producto={productoEditado} cerrar={() => cambiarParametros({}, { replace: true })} guardar={guardar} />}
    </Productor>
  );
}

function Edicion({ producto, cerrar, guardar }) {
  const dialogo = useRef(null);
  useEffect(() => { dialogo.current?.showModal(); }, []);

  function guardarEdicion(evento) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const nombre = datos.get('nombre').trim();
    if (!nombre) return;
    guardar({ ...producto, nombre, categoria: datos.get('categoria'), precio: Number(datos.get('precio')), cantidad: Number(datos.get('cantidad')), descripcion: datos.get('descripcion').trim(), activo: datos.get('estado') === 'activo' });
  }

  return (
    <dialog ref={dialogo} className="dialogo dialogo-productor" aria-labelledby="titulo-edicion" onCancel={cerrar}>
      <header><div><h2 className="subtitulo" id="titulo-edicion">Editar producto</h2><p className="nota t-medio">Actualiza la información y la disponibilidad.</p></div><button className="accion-texto" type="button" aria-label="Cerrar edición" onClick={cerrar}>✕</button></header>
      <form className="formulario-edicion" onSubmit={guardarEdicion}>
        <div className="campo"><label htmlFor="editar-nombre">Nombre del producto</label><input id="editar-nombre" name="nombre" defaultValue={producto.nombre} required /></div>
        <div className="campo"><label htmlFor="editar-categoria">Categoría</label><select id="editar-categoria" name="categoria" defaultValue={producto.categoria}>{categorias.map(item => <option key={item}>{item}</option>)}</select></div>
        <div className="campos-par">
          <div className="campo"><label htmlFor="editar-precio">Precio (COP)</label><input id="editar-precio" name="precio" type="number" min="1" step="1" defaultValue={producto.precio} required /></div>
          <div className="campo"><label htmlFor="editar-stock">Cantidad disponible</label><input id="editar-stock" name="cantidad" type="number" min="0" step="1" defaultValue={producto.cantidad} required /></div>
        </div>
        <div className="campo"><label htmlFor="editar-descripcion">Descripción</label><textarea id="editar-descripcion" name="descripcion" rows="3" defaultValue={producto.descripcion || ''} /></div>
        <div className="campo"><label htmlFor="editar-estado">Estado</label><select id="editar-estado" name="estado" defaultValue={producto.activo ? 'activo' : 'agotado'}><option value="activo">Activo</option><option value="agotado">Agotado</option></select></div>
        <div className="acciones-productor"><button className="boton boton-secundario" type="button" onClick={cerrar}>Cancelar</button><button className="boton boton-primario" type="submit">Guardar cambios</button></div>
      </form>
    </dialog>
  );
}
