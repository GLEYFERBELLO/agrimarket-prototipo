export function filtrarInventario(productos, busqueda, estado) {
  const texto = normalizar(busqueda.trim());
  return productos.filter(producto => {
    const coincideEstado = estado === 'todos' || producto.activo === (estado === 'activos');
    return coincideEstado && normalizar(`${producto.nombre} ${producto.categoria}`).includes(texto);
  });
}

function normalizar(texto) {
  return texto.toLocaleLowerCase('es').normalize('NFD').replace(/\p{Diacritic}/gu, '');
}
