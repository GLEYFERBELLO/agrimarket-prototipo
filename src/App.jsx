import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Inicio from './comprador/Inicio.jsx'
import Catalogo from './comprador/Catalogo.jsx'
import Producto from './comprador/Producto.jsx'
import Solicitud from './comprador/Solicitud.jsx'
import MisSolicitudes from './comprador/MisSolicitudes.jsx'
import InicioSesion from './productor/InicioSesion.jsx'
import Panel from './productor/Panel.jsx'
import Gestion from './productor/Gestion.jsx'
import Publicar from './productor/Publicar.jsx'
import Solicitudes from './productor/Solicitudes.jsx'
import Reportes from './productor/Reportes.jsx'
import PantallaPendiente from './productor/PantallaPendiente.jsx'
import Registro from './registro/Registro.jsx'
import NoEncontrado from './compartido/NoEncontrado.jsx'

function RegistroConAccesos() {
  return <Registro tieneAcceso={InicioSesion !== PantallaPendiente} tienePanel={Panel !== PantallaPendiente} />
}

const paginas = [
  ['/', Inicio, 'Inicio'],
  ['/catalogo', Catalogo, 'Catálogo'],
  ['/producto/:id', Producto, 'Detalle del producto'],
  ['/solicitud/:id', Solicitud, 'Solicitar compra'],
  ['/mis-solicitudes', MisSolicitudes, 'Mis solicitudes'],
  ['/login', InicioSesion, 'Iniciar sesión'],
  ['/registro', RegistroConAccesos, 'Registro de productor'],
  ['/panel', Panel, 'Panel del productor'],
  ['/gestion', Gestion, 'Gestión de productos'],
  ['/publicar', Publicar, 'Publicar producto'],
  ['/solicitudes', Solicitudes, 'Solicitudes recibidas'],
  ['/reportes', Reportes, 'Reportes'],
]
const anteriores = {
  '/index.html': '/',
  '/catalogo.html': '/catalogo',
  '/producto.html': '/catalogo',
  '/solicitud.html': '/catalogo',
  '/mis-solicitudes.html': '/mis-solicitudes',
  '/login.html': '/login',
  '/login-error.html': '/login?error=1',
  '/login-error': '/login?error=1',
  '/registro.html': '/registro',
  '/registro-exito.html': '/registro?estado=creada',
  '/registro-validacion.html': '/registro?estado=validacion',
  '/panel.html': '/panel',
  '/gestion.html': '/gestion',
  '/publicar.html': '/publicar',
  '/solicitudes.html': '/solicitudes',
  '/reportes.html': '/reportes',
}

function Pantalla({ Componente, titulo }) {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = `${titulo} · AgriMarket`
    const ancla = hash ? document.getElementById(hash.slice(1)) : null
    if (ancla) ancla.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [titulo, pathname, hash])
  return Componente === PantallaPendiente ? <PantallaPendiente titulo={titulo} /> : <Componente />
}

export default function App() {
  return (
    <Routes>
      {paginas.map(([ruta, Componente, titulo]) => (
        <Route key={ruta} path={ruta} element={<Pantalla Componente={Componente} titulo={titulo} />} />
      ))}
      {Object.entries(anteriores).map(([ruta, destino]) => (
        <Route key={ruta} path={ruta} element={<Navigate replace to={destino} />} />
      ))}
      <Route path="*" element={<Pantalla Componente={NoEncontrado} titulo="Página no encontrada" />} />
    </Routes>
  )
}
