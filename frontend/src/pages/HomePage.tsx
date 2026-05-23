import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="hero">
      <p className="project-label">Diseño de Interfaces · AA2</p>

      <h1>studyFlow</h1>

      <p className="subtitle">
        Consulta talleres formativos y gestiona tus inscripciones de forma
        sencilla.
      </p>

      <div className="actions">
        <Link className="primary-button" to="/login">
          Iniciar sesión
        </Link>
        <Link className="secondary-button" to="/register">
          Crear cuenta
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
