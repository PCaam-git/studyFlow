import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Header() {
  const { session, isAuthenticated, logout } = useAuth();

  const navigate = useNavigate();

  function handleLogout() {
    // se elimina la sesion del localStorage
    logout();
    // y redirige a la página inicial
    navigate("/");
  }

  return (
    <header className="header">
      <div className="header-content">
        <NavLink className="brand" to="/">
          studyFlow
        </NavLink>

        <nav className="navigation" aria-label="Navegación principal">
          <NavLink
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            to="/"
          >
            Inicio
          </NavLink>

          {!isAuthenticated && (
            <>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                to="/login"
              >
                Iniciar sesión
              </NavLink>

              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
                to="/register"
              >
                Registrarse
              </NavLink>
            </>
          )}

          {isAuthenticated && (
            <>
              {session?.user.role === "USER" && (
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                  to="/dashboard"
                >
                  Mi panel
                </NavLink>
              )}

              {session?.user.role === "ADMIN" && (
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                  to="/admin"
                >
                  Administración
                </NavLink>
              )}

              <span className="session-user">
                Hola, {session?.user.username}
              </span>

              <button
                className="logout-button"
                type="button"
                onClick={handleLogout}
              >
                Cerrar sesión
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
