import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MarcaProductor } from './Productor.jsx'

export const credencialesDemostracion = {
  correo: 'productor@agrimarket.com',
  clave: 'Agri1234',
}

export function validarAcceso({ correo, clave }) {
  const errores = {}
  const correoLimpio = correo.trim()

  if (!correoLimpio) {
    errores.correo = 'Escribe tu correo electrónico.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoLimpio)) {
    errores.correo = 'Escribe un correo electrónico válido.'
  }

  if (!clave) {
    errores.clave = 'Escribe tu contraseña.'
  } else if (clave.length < 8) {
    errores.clave = 'La contraseña debe tener al menos 8 caracteres.'
  }

  return errores
}

export default function InicioSesion() {
  const navegar = useNavigate()
  const [correo, cambiarCorreo] = useState('')
  const [clave, cambiarClave] = useState('')
  const [errores, cambiarErrores] = useState({})
  const [mensaje, cambiarMensaje] = useState('')
  const [mostrarAyuda, cambiarMostrarAyuda] = useState(false)

  function enviar(evento) {
    evento.preventDefault()
    cambiarMensaje('')
    const nuevosErrores = validarAcceso({ correo, clave })
    cambiarErrores(nuevosErrores)

    if (Object.keys(nuevosErrores).length) {
      document.getElementById(Object.keys(nuevosErrores)[0])?.focus()
      return
    }

    const coincideCorreo = correo.trim().toLowerCase() === credencialesDemostracion.correo
    const coincideClave = clave === credencialesDemostracion.clave
    if (!coincideCorreo || !coincideClave) {
      cambiarMensaje('El correo o la contraseña no coinciden con los datos de demostración.')
      return
    }
    navegar('/panel')
  }

  return (
    <main className="acceso-productor">
      <section className="presentacion-productor" aria-label="Información de AgriMarket">
        <MarcaProductor to="/" />
        <div className="mensaje-productor">
          <p className="sello-productor">PRODUCTORES LOCALES</p>
          <h2>Tu trabajo del campo merece <span>llegar más lejos.</span></h2>
          <p>Administra tus productos y atiende las solicitudes de compra desde un solo lugar.</p>
          <div className="ilustracion-acceso" aria-hidden="true"><span /><span /></div>
          <p className="nota">AgriMarket · Mercado directo del campo</p>
        </div>
      </section>

      <section className="entrada-productor">
        <form className="formulario" onSubmit={enviar} noValidate>
          <div>
            <h1 className="titulo">Iniciar sesión</h1>
            <p className="cuerpo-s t-medio">Ingresa con los datos de tu cuenta de productor.</p>
          </div>

          <div className={`campo${errores.correo ? ' error' : ''}`}>
            <label htmlFor="correo">Correo electrónico</label>
            <input id="correo" name="correo" type="email" autoComplete="username"
              placeholder="nombre@correo.com" value={correo}
              onChange={evento => cambiarCorreo(evento.target.value)}
              aria-invalid={Boolean(errores.correo)} aria-describedby="ayuda-correo" />
            <span className="ayuda" id="ayuda-correo" role={errores.correo ? 'alert' : undefined}>
              {errores.correo || 'Usa el correo registrado como productor.'}
            </span>
          </div>

          <div className={`campo${errores.clave ? ' error' : ''}`}>
            <label htmlFor="clave">Contraseña</label>
            <input id="clave" name="clave" type="password" autoComplete="current-password"
              placeholder="Escribe tu contraseña" value={clave}
              onChange={evento => cambiarClave(evento.target.value)}
              aria-invalid={Boolean(errores.clave)} aria-describedby="ayuda-clave" />
            <span className="ayuda" id="ayuda-clave" role={errores.clave ? 'alert' : undefined}>
              {errores.clave || 'Debe tener al menos 8 caracteres.'}
            </span>
          </div>

          {mensaje && <p className="aviso aviso-atencion error-acceso" role="alert">{mensaje}</p>}
          <button className="boton boton-primario boton-bloque" type="submit">Ingresar</button>

          <button className="enlace-recuperar accion-texto" type="button"
            aria-expanded={mostrarAyuda} aria-controls="ayuda-acceso"
            onClick={() => cambiarMostrarAyuda(visible => !visible)}>
            ¿Necesitas ayuda para acceder?
          </button>

          {mostrarAyuda && (
            <div className="aviso aviso-marca" id="ayuda-acceso" role="status">
              <p className="cuerpo-s">Para esta versión de demostración, utiliza los datos de prueba que aparecen al final del formulario. Si tienes una cuenta real, solicita apoyo al administrador del proyecto.</p>
            </div>
          )}

          <p className="enlace-registro">¿Aún no tienes cuenta? <Link to="/registro">Crear cuenta de productor</Link></p>
          <div className="aviso aviso-marca">
            <p className="nota"><strong>Datos ficticios para probar:</strong></p>
            <p className="nota">Correo: {credencialesDemostracion.correo}</p>
            <p className="nota">Contraseña: {credencialesDemostracion.clave}</p>
          </div>
        </form>
      </section>
    </main>
  )
}
