import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ilustracion from './404-agrimarket.jpeg'
import './no-encontrado.css'

export default function NoEncontrado() {
  useEffect(() => {
    const tituloAnterior = document.title
    document.title = 'Página no encontrada (404) | AgriMarket Colombia'
    return () => { document.title = tituloAnterior }
  }, [])

  return (
    <div className="no-encontrado">
      <a className="saltar" href="#contenido-404">Saltar al contenido</a>
      <header className="barra no-encontrado__barra">
        <Link className="marca" to="/">
          <span className="logo" aria-hidden="true" />
          AgriMarket Colombia
        </Link>
        <nav aria-label="Navegación principal">
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/catalogo">Catálogo</Link></li>
            <li><Link to="/login">Ingresar</Link></li>
          </ul>
        </nav>
      </header>

      <main id="contenido-404" className="no-encontrado__contenido" tabIndex={-1}>
        <img
          className="no-encontrado__ilustracion"
          src={ilustracion}
          alt="Campesino buscando una cosecha en el campo. Error 404."
        />
        <h1>¡Ups! No encontramos lo que buscabas</h1>
        <p className="no-encontrado__explicacion">
          La página o el producto agrícola no está disponible, el enlace cambió o la dirección escrita tiene algún error.
        </p>
        <div className="no-encontrado__acciones">
          <Link className="boton no-encontrado__principal" to="/">Volver al inicio</Link>
          <Link className="boton boton-secundario" to="/catalogo">Explorar catálogo</Link>
        </div>
      </main>

      <footer className="no-encontrado__pie">
        <p>AgriMarket Colombia © 2026 — Conectando productores y compradores del campo colombiano.</p>
      </footer>
    </div>
  )
}
