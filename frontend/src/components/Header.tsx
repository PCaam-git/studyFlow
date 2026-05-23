import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <div className="header-content">

        {/* brand lleva siempre a la página de inicio, por eso se usa NavLink con to="/"*/}
        <NavLink className="brand" to="/">
          studyFlow
        </NavLink>

         {/* isActive marca visualmente el enlace activo*/}
        <nav className="navigation" aria-label="Navegación principal">
          <NavLink
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            to="/"
          >
            Inicio
          </NavLink>

          <NavLink
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            to="/login"
          >
            Iniciar sesión
          </NavLink>

          <NavLink
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            to="/register"
          >
            Registrarse
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header