import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function HomePage() {
  // modifica el contenido segun si hay o no una sesion activa
  const { session, isAuthenticated } = useAuth();

  return (
    <section className="hero">
      <h1>studyFlow</h1>

      <p className="subtitle">
        Consulta los talleres formativos y gestiona tus inscripciones de forma
        sencilla.
      </p>

      {!isAuthenticated && (
        <div className="actions">
          <Link className="primary-button" to="/login">
            Iniciar sesión
          </Link>

          <Link className="secondary-button" to="/register">
            Crear cuenta
          </Link>
        </div>
      )}

      {isAuthenticated && (
        <div className="welcome-message">
          <p>
            Sesión iniciada como <strong>{session?.user.username}</strong>.
          </p>

          {session?.user.role === "USER" && (
            <Link
              className="primary-button dashboard-access-button"
              to="/dashboard"
            >
              Ir a mi panel
            </Link>
          )}

          {session?.user.role === "ADMIN" && (
            <Link
              className="primary-button dashboard-access-button"
              to="/admin"
            >
              Ir a administración
            </Link>
          )}
        </div>
      )}
    </section>
  );
}

export default HomePage;
