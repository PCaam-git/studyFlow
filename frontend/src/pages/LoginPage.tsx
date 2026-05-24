import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { useAuth } from "../auth/AuthContext";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // informacion para el usuario durante el inicio de sesion
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const registrationSuccess = location.state?.registrationSuccess === true;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Evita que el formulario recargue la página completa.
    event.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const newSession = await login({
        username,
        password,
      });

      if (newSession.user.role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch {
      setError("Usuario o contraseña incorrectos");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="form-page">
      <h1>Iniciar sesión</h1>

      <p className="form-introduction">
        Accede para consultar tus talleres e inscripciones.
      </p>

      {registrationSuccess && (
        <p className="success-message" role="status">
          Cuenta creada correctamente. Ya puedes iniciar sesión.
        </p>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="username">Usuario</label>
          <input
            id="username"
            name="username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        {error && <ErrorMessage message={error} />}

        <button
          className="primary-button form-button"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
        </button>
      </form>

      <p className="form-footer">
        ¿Todavía no tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </section>
  );
}

export default LoginPage;
