import { Link } from 'react-router-dom'

export default function NoEncontrado() {
  return (
    <main className="movil" id="contenido">
      <h1 className="titulo">Página no encontrada</h1>
      <Link className="boton boton-secundario" to="/">Volver al inicio</Link>
    </main>
  )
}
