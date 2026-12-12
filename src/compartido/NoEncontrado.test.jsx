import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { expect, it } from 'vitest'
import NoEncontrado from './NoEncontrado.jsx'

it('permite recuperar la navegación al abrir una ruta que no existe', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={['/producto/desconocido']}>
      <Routes>
        <Route path="/catalogo" element={<h1>Catálogo</h1>} />
        <Route path="*" element={<NoEncontrado />} />
      </Routes>
    </MemoryRouter>,
  )

  expect(screen.getByRole('heading', { name: '¡Ups! No encontramos lo que buscabas' })).toBeInTheDocument()
  expect(screen.getByRole('img', { name: /campesino/i })).toHaveAttribute('src', expect.stringContaining('404-agrimarket'))
  expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/')

  await user.click(screen.getByRole('link', { name: 'Explorar catálogo' }))

  expect(screen.getByRole('heading', { name: 'Catálogo' })).toBeInTheDocument()
})
