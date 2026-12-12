import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import './registro.css'

const campos = [
  { id: 'nombre', titulo: 'Nombre completo', ejemplo: 'Ej. Juan Pérez', requerido: true, minimo: 3 },
  { id: 'finca', titulo: 'Nombre del negocio o finca', ejemplo: 'Ej. Finca El Paraíso', requerido: true, minimo: 2 },
  { id: 'correo', titulo: 'Correo electrónico', ejemplo: 'nombre@correo.com', tipo: 'email', requerido: true },
  { id: 'telefono', titulo: 'Número de celular', ejemplo: '300 000 0000', tipo: 'tel', requerido: true },
  { id: 'municipio', titulo: 'Municipio', ejemplo: 'Ej. Rionegro', requerido: true, minimo: 2 },
  { id: 'clave', titulo: 'Contraseña', ejemplo: 'Crea una contraseña segura', tipo: 'password', requerido: true, minimo: 8 },
]

export function validarRegistro(datos) {
  const errores = {}
  for (const { id, titulo, requerido, minimo } of campos) {
    const valor = String(datos[id] ?? '').trim()
    if (requerido && !valor) errores[id] = 'Completa este campo.'
    else if (minimo && valor.length < minimo) errores[id] = `${titulo} debe tener al menos ${minimo} caracteres.`
  }
  if (datos.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim())) {
    errores.correo = 'Escribe un correo válido.'
  }
  if (datos.telefono && !/^3\d{9}$/.test(datos.telefono.replace(/[\s-]/g, ''))) {
    errores.telefono = 'Escribe un número de celular colombiano de 10 dígitos.'
  }
  if (!datos.acepto) errores.acepto = 'Confirma que usarás datos de demostración.'
  return errores
}

export default function Registro({ tieneAcceso = false, tienePanel = false }) {
  const navegar = useNavigate()
  const [parametros] = useSearchParams()
  const completado = parametros.get('estado') === 'creada'
  const [errores, setErrores] = useState(() => parametros.get('estado') === 'validacion' ? validarRegistro({}) : {})

  function registrar(evento) {
    evento.preventDefault()
    const datos = Object.fromEntries(new FormData(evento.currentTarget))
    const resultado = validarRegistro(datos)
    setErrores(resultado)
    const primerError = Object.keys(resultado)[0]
    if (primerError) {
      evento.currentTarget.elements.namedItem(primerError)?.focus()
      return
    }
    navegar('/registro?estado=creada', { replace: true })
  }

  return (
    <div className="registro-pagina">
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <header className="registro-barra">
        <Link className="marca" to="/">
          <span className="registro-logo" aria-hidden="true">A</span>
          <span>AgriMarket<small>Mercado directo del campo</small></span>
        </Link>
      </header>
      <main className="registro-cuerpo" id="contenido" tabIndex="-1">
        {completado ? (
          <section className="tarjeta registro-confirmacion">
            <span className="registro-marca-exito" aria-hidden="true">✓</span>
            <h1 className="titulo">Registro de demostración completado</h1>
            <p className="cuerpo-s t-medio">Completaste el formulario de demostración.</p>
            {tienePanel
              ? <Link className="boton boton-primario" to="/panel">Ir a mi panel</Link>
              : <Link className="boton boton-primario" to="/catalogo">Explorar catálogo</Link>}
          </section>
        ) : (
          <>
            <div className="registro-encabezado">
              <h1 className="titulo">Crea tu cuenta de productor</h1>
              <p className="cuerpo-s t-medio">Prueba el registro de productor con datos de ejemplo.</p>
            </div>
            <form className="tarjeta registro-formulario" noValidate onSubmit={registrar}>
              <h2 className="subtitulo">Información del productor</h2>
              <div className="registro-campos">
                {campos.map(({ id, titulo, ejemplo, tipo = 'text', requerido, minimo }) => (
                  <div className={errores[id] ? 'campo error' : 'campo'} key={id}>
                    <label htmlFor={id}>{titulo}</label>
                    <input id={id} name={id} placeholder={ejemplo} type={tipo} required={requerido}
                      minLength={minimo} autoComplete={id === 'clave' ? 'new-password' : 'off'}
                      aria-invalid={errores[id] ? true : undefined}
                      aria-describedby={errores[id] ? `ayuda-${id}` : undefined} />
                    {errores[id] && <p className="ayuda" id={`ayuda-${id}`} role="alert">{errores[id]}</p>}
                  </div>
                ))}
              </div>
              <div>
                <label className="registro-acepto">
                  <input type="checkbox" name="acepto" required aria-invalid={errores.acepto ? true : undefined}
                    aria-describedby={errores.acepto ? 'ayuda-acepto' : undefined} />
                  Usaré datos de demostración.
                </label>
                {errores.acepto && <p className="nota registro-error" id="ayuda-acepto" role="alert">{errores.acepto}</p>}
              </div>
              <button className="boton boton-primario boton-bloque" type="submit">Crear cuenta</button>
              <p className="nota registro-entrada">
                {tieneAcceso ? <>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></> : <Link to="/">Volver al inicio</Link>}
              </p>
            </form>
          </>
        )}
      </main>
    </div>
  )
}
