import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { registerRequest } from "../auth/authApi";

function RegisterPage() {
  // Cada campo se guarda como estado local
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("PREFER_NOT_TO_SAY");
  const [ageGroup, setAgeGroup] = useState("PREFER_NOT_TO_SAY");

  // informacion sobre el estado de la peticion
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleRegister() {
    setError("");
    setIsLoading(true);

    try {
      await registerRequest({
        username,
        password,
        email,
        fullName,
        phone: Number(phone),
        gender: gender as "FEMALE" | "MALE" | "OTHER" | "PREFER_NOT_TO_SAY",
        ageGroup: ageGroup as
          | "UNDER_18"
          | "BETWEEN_18_24"
          | "BETWEEN_25_34"
          | "BETWEEN_35_44"
          | "BETWEEN_45_54"
          | "BETWEEN_55_64"
          | "OVER_65"
          | "PREFER_NOT_TO_SAY",
      });

      // El backend no devuelve token JWT, así que redirigo a login para inicio de sesion
      navigate("/login", {
        state: {
          registrationSuccess: true,
        },
      });
    } catch {
      setError(
        "Error al crear la cuenta. Revisa los datos introducidos.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="form-page register-page">
      <h1>Crear cuenta</h1>

      <p className="form-introduction">
        Regístrate para consultar talleres y gestionar tus inscripciones.
      </p>

      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault();
          void handleRegister();
        }}
      >
        <div className="form-field">
          <label htmlFor="register-username">Usuario</label>
          <input
            id="register-username"
            name="username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="register-password">Contraseña</label>
          <input
            id="register-password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="register-email">Correo electrónico</label>
          <input
            id="register-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="register-full-name">Nombre completo</label>
          <input
            id="register-full-name"
            name="fullName"
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="register-phone">Teléfono</label>
          <input
            id="register-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            pattern="[6-7][0-9]{8}"
            placeholder="600000000"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="register-gender">Género</label>
          <select
            id="register-gender"
            name="gender"
            value={gender}
            onChange={(event) => setGender(event.target.value)}
            required
          >
            <option value="PREFER_NOT_TO_SAY">Prefiero no contestar</option>
            <option value="FEMALE">Femenino</option>
            <option value="MALE">Masculino</option>
            <option value="OTHER">Otro</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="register-age-group">Grupo de edad</label>
          <select
            id="register-age-group"
            name="ageGroup"
            value={ageGroup}
            onChange={(event) => setAgeGroup(event.target.value)}
            required
          >
            <option value="PREFER_NOT_TO_SAY">Prefiero no contestar</option>
            <option value="UNDER_18">Menos de 18</option>
            <option value="BETWEEN_18_24">18-24</option>
            <option value="BETWEEN_25_34">25-34</option>
            <option value="BETWEEN_35_44">35-44</option>
            <option value="BETWEEN_45_54">45-54</option>
            <option value="BETWEEN_55_64">55-64</option>
            <option value="OVER_65">65 o más</option>
          </select>
        </div>

        {error && <ErrorMessage message={error} />}

        <button
          className="primary-button form-button"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Creando cuenta..." : "Crear cuenta"}
        </button>
      </form>

      <p className="form-footer">
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </section>
  );
}

export default RegisterPage;
