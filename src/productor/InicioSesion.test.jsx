import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import InicioSesion, { credencialesDemostracion, validarAcceso } from './InicioSesion.jsx'

function renderAcceso() {
  return render(
    <MemoryRouter initialEntries={['/login']}>
      <Routes>
        <Route path="/login" element={<InicioSesion />} />
        <Route path="/panel" element={<h1>Panel del productor</h1>} />
        <Route path="/registro" element={<h1>Registro de productor</h1>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('inicio de sesión del productor', () => {
  it('valida correo inválido y contraseña corta', () => {
    expect(validarAcceso({ correo: 'correo-invalido', clave: '123' })).toEqual({
      correo: 'Escribe un correo electrónico válido.',
      clave: 'La contraseña debe tener al menos 8 caracteres.',
    })
  })

  it('muestra errores junto a sus campos y enfoca el primero', async () => {
    const usuario = userEvent.setup()
    renderAcceso()
    await usuario.type(screen.getByLabelText('Correo electrónico'), 'correo-invalido')
    await usuario.type(screen.getByLabelText('Contraseña'), '123')
    await usuario.click(screen.getByRole('button', { name: 'Ingresar' }))
    expect(screen.getByText('Escribe un correo electrónico válido.')).toHaveAttribute('role', 'alert')
    expect(screen.getByText('La contraseña debe tener al menos 8 caracteres.')).toHaveAttribute('role', 'alert')
    expect(screen.getByLabelText('Correo electrónico')).toHaveFocus()
  })

  it('muestra la ayuda de acceso', async () => {
    const usuario = userEvent.setup()
    renderAcceso()
    await usuario.click(screen.getByRole('button', { name: '¿Necesitas ayuda para acceder?' }))
    expect(screen.getByRole('status')).toHaveTextContent('utiliza los datos de prueba')
  })

  it('rechaza credenciales distintas a las ficticias', async () => {
    const usuario = userEvent.setup()
    renderAcceso()
    await usuario.type(screen.getByLabelText('Correo electrónico'), 'otro@correo.com')
    await usuario.type(screen.getByLabelText('Contraseña'), 'OtraClave123')
    await usuario.click(screen.getByRole('button', { name: 'Ingresar' }))
    expect(screen.getByRole('alert')).toHaveTextContent('no coinciden con los datos de demostración')
  })

  it('dirige al panel con los datos ficticios válidos', async () => {
    const usuario = userEvent.setup()
    renderAcceso()
    await usuario.type(screen.getByLabelText('Correo electrónico'), credencialesDemostracion.correo)
    await usuario.type(screen.getByLabelText('Contraseña'), credencialesDemostracion.clave)
    await usuario.click(screen.getByRole('button', { name: 'Ingresar' }))
    expect(screen.getByRole('heading', { name: 'Panel del productor' })).toBeVisible()
  })
})
