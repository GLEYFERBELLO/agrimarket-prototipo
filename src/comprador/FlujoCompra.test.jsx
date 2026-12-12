import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { expect, it } from 'vitest';
import Catalogo from './Catalogo.jsx';
import MisSolicitudes from './MisSolicitudes.jsx';
import Producto from './Producto.jsx';
import Solicitud from './Solicitud.jsx';
import { PRODUCTOS } from './catalogo';
import { guardarSolicitud, leerSolicitudes } from './solicitudes';

function abrir(ruta) {
  const usuario = userEvent.setup();
  const vista = render(<MemoryRouter initialEntries={[ruta]}><Routes>
    <Route path="/catalogo" element={<Catalogo />} />
    <Route path="/producto/:id" element={<Producto />} />
    <Route path="/solicitud/:id" element={<Solicitud />} />
    <Route path="/mis-solicitudes" element={<MisSolicitudes />} />
  </Routes></MemoryRouter>);
  return { usuario, cerrar: vista.unmount };
}

it('muestra la unidad y total, valida el contacto y guarda la forma de entrega elegida', async () => {
  const { usuario } = abrir('/solicitud/aguacate-hass');
  const cantidad = screen.getByRole('spinbutton', { name: 'Cantidad solicitada' });
  await usuario.clear(cantidad);
  await usuario.type(cantidad, '3');
  expect(screen.getByText('COP 25.500')).toBeInTheDocument();
  await usuario.click(screen.getByRole('button', { name: 'Disminuir cantidad' }));
  expect(cantidad).toHaveValue(2);
  await usuario.type(screen.getByLabelText(/nombre/i), 'Compradora de prueba');
  const telefono = screen.getByLabelText(/teléfono/i);
  await usuario.type(telefono, 'ABC123');
  await usuario.type(screen.getByLabelText(/barrio o ubicación/i), 'Centro');
  await usuario.click(screen.getByRole('radio', { name: 'Punto acordado con el productor' }));
  await usuario.click(screen.getByRole('button', { name: 'Guardar solicitud' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Escribe un teléfono de 10 dígitos.');
  expect(telefono).toHaveFocus();
  expect(leerSolicitudes()).toEqual([]);
  await usuario.clear(telefono);
  await usuario.type(telefono, '3000000000');
  await usuario.click(screen.getByRole('button', { name: 'Guardar solicitud' }));
  expect(await screen.findByText(/solicitud guardada/i)).toBeInTheDocument();
  expect(leerSolicitudes()[0]).toMatchObject({ cantidad: 2, total: 17000, entrega: 'punto' });
});

it('al volver a abrir encuentra el caso guardado por teléfono o código y filtra por estado', async () => {
  const producto = PRODUCTOS.find((p) => p.id === 'aguacate-hass');
  const solicitud = guardarSolicitud(producto, { cantidad: '1', nombre: 'Persona de prueba', telefono: '3000000000', ubicacion: 'Centro', entrega: 'finca' });
  const { cerrar } = abrir(`/mis-solicitudes?codigo=${solicitud.id}`);
  const region = await screen.findByRole('region', { name: 'Resultados de la consulta' });
  expect(within(region).getByText('Aguacates Hass')).toBeInTheDocument();
  cerrar();
  const { usuario } = abrir('/mis-solicitudes');
  const entrada = screen.getByRole('searchbox', { name: 'Consulta tus solicitudes' });
  await usuario.type(entrada, '300-000-0000');
  await usuario.click(screen.getByRole('button', { name: 'Consultar' }));
  const nuevaRegion = await screen.findByRole('region', { name: 'Resultados de la consulta' });
  expect(within(nuevaRegion).getByText('Pendiente', { exact: true })).toBeInTheDocument();
  await usuario.click(within(nuevaRegion).getByRole('button', { name: 'Aceptadas' }));
  expect(within(nuevaRegion).getByText(/no encontramos solicitudes/i)).toBeInTheDocument();
  await usuario.click(within(nuevaRegion).getByRole('button', { name: 'Pendientes' }));
  expect(within(nuevaRegion).getByText(solicitud.id)).toBeInTheDocument();
  await usuario.clear(entrada);
  await usuario.type(entrada, '123');
  await usuario.click(screen.getByRole('button', { name: 'Consultar' }));
  expect(screen.getByRole('alert')).toHaveTextContent(/ingresa el código/i);
});

it('el catálogo muestra resultados vacíos y vuelve a los productos con los filtros limpios', async () => {
  const { usuario } = abrir('/catalogo?q=producto-inexistente');
  expect(screen.getByText(/no hay productos/i)).toBeInTheDocument();
  await usuario.click(screen.getByRole('button', { name: 'Limpiar filtros' }));
  const resultados = screen.getByRole('region', { name: 'Resultados' });
  expect(within(resultados).getByRole('link', { name: /mora de castilla/i })).toBeInTheDocument();
  await usuario.click(screen.getByLabelText('Solo disponibles'));
  expect(within(resultados).queryByRole('link', { name: /mora de castilla/i })).not.toBeInTheDocument();
  await usuario.selectOptions(screen.getByLabelText('Municipio'), 'Rionegro');
  expect(within(resultados).getByRole('link', { name: /zanahoria/i })).toBeInTheDocument();
  expect(within(resultados).queryByRole('link', { name: /aguacate/i })).not.toBeInTheDocument();
  await usuario.clear(screen.getByLabelText('Buscar producto o productor'));
  await usuario.type(screen.getByLabelText('Buscar producto o productor'), 'XYZ');
  expect(within(resultados).getByText(/no hay productos/i)).toBeInTheDocument();
});

it('muestra un producto agotado sin ofrecer compra y bloquea la ruta de solicitud directa', () => {
  const { cerrar } = abrir('/producto/mora-castilla');
  expect(screen.getByRole('heading', { name: 'Mora de Castilla' })).toBeInTheDocument();
  expect(screen.getByText('Agotado', { exact: true })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Solicitar compra' })).not.toBeInTheDocument();
  cerrar();
  abrir('/solicitud/mora-castilla');
  expect(screen.getByRole('heading', { name: 'Solicitud no disponible' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Guardar solicitud' })).not.toBeInTheDocument();
});
