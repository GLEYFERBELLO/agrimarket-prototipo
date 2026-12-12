import { Link } from 'react-router-dom'

export default function PantallaPendiente({ titulo }) {
  return (
    <main className="movil" id="contenido">
      <h1 className="titulo">{titulo}</h1>
      <p className="cuerpo-s t-medio">Esta pantalla está pendiente de integración.</p>
      <Link className="boton boton-secundario" to="/">Volver al inicio</Link>
    </main>
  )
}
