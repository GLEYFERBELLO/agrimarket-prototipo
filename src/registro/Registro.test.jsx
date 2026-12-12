import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Registro, { validarRegistro } from './Registro.jsx'

const datos = {
  nombre: 'Juan Pérez',
  finca: 'Finca El Paraíso',
  correo: 'productor@example.com',
  telefono: '300 000 0000',
  municipio: 'Rionegro',
  clave: 'Demo2026',
  acepto: 'on',
}

describe('registro del productor', () => {
  it('identifica datos de contacto inválidos y contraseñas cortas', () => {
    expect(validarRegistro(datos)).toEqual({})
    expect(validarRegistro({ ...datos, correo: 'correo', telefono: '123', clave: '123', acepto: '' })).toEqual({
      correo: 'Escribe un correo válido.',
      telefono: 'Escribe un número de celular colombiano de 10 dígitos.',
      clave: 'Contraseña debe tener al menos 8 caracteres.',
      acepto: 'Confirma que usarás datos de demostración.',
    })
  })

  it('enfoca el primer error, confirma el registro y abre el catálogo', async () => {
    const usuario = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/registro']}>
        <Routes>
          <Route path="/registro" element={<Registro />} />
          <Route path="/catalogo" element={<h1>Catálogo de productos</h1>} />
        </Routes>
      </MemoryRouter>,
    )
    await usuario.click(screen.getByRole('button', { name: 'Crear cuenta' }))
    expect(screen.getByLabelText('Nombre completo')).toHaveFocus()
    expect(screen.getAllByRole('alert')).toHaveLength(7)
    await usuario.type(screen.getByLabelText('Nombre completo'), datos.nombre)
    await usuario.type(screen.getByLabelText('Nombre del negocio o finca'), datos.finca)
    await usuario.type(screen.getByLabelText('Correo electrónico'), datos.correo)
    await usuario.type(screen.getByLabelText('Número de celular'), datos.telefono)
    await usuario.type(screen.getByLabelText('Municipio'), datos.municipio)
    await usuario.type(screen.getByLabelText('Contraseña'), datos.clave)
    await usuario.click(screen.getByRole('checkbox'))
    await usuario.click(screen.getByRole('button', { name: 'Crear cuenta' }))
    expect(screen.getByRole('heading', { name: 'Registro de demostración completado' })).toBeVisible()
    expect(localStorage.length).toBe(0)
    await usuario.click(screen.getByRole('link', { name: 'Explorar catálogo' }))
    expect(screen.getByRole('heading', { name: 'Catálogo de productos' })).toBeVisible()
  })

  it('reproduce la vista de validación del enlace anterior', () => {
    render(<MemoryRouter initialEntries={['/registro?estado=validacion']}><Registro /></MemoryRouter>)
    expect(screen.getByLabelText('Correo electrónico')).toHaveAttribute('aria-invalid', 'true')
  })

  it('ofrece acceso y panel cuando esos módulos están disponibles', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/registro']}><Registro tieneAcceso tienePanel /></MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Inicia sesión' })).toHaveAttribute('href', '/login')
    unmount()
    render(
      <MemoryRouter initialEntries={['/registro?estado=creada']}><Registro tieneAcceso tienePanel /></MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Ir a mi panel' })).toHaveAttribute('href', '/panel')
  })
})
