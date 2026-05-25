import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  createRegistration,
  getUserRegistrations,
} from "../services/registrationApi";
import { getWorkshopById } from "../services/workshopApi";
import type { Workshop } from "../types/workshop";
import { formatDate } from "../utils/dashboardUtils";

function WorkshopDetailPage() {
  // useParams recupera el id incluido en la ruta /workshops/:id.
  const { id } = useParams();

  // La sesión contiene el id del usuario y su token JWT.
  const { session } = useAuth();

  const navigate = useNavigate();

  const [workshop, setWorkshop] = useState<Workshop | null>(null);

  // indica si el usuario ya tiene una inscripcion asociada al taller
  const [isAlreadyRegistered, setIsAlreadyRegistered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadWorkshopDetail() {
      const workshopId = Number(id);

      if (Number.isNaN(workshopId)) {
        setError("El taller seleccionado no es válido.");
        setIsLoading(false);
        return;
      }

      if (!session) {
        setError("No se ha podido comprobar tu sesión.");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        // se cargan a la vez las inscripciones y el taller para saber si debe mostrarse o no el boton
        const [loadedWorkshop, loadedRegistrations] = await Promise.all([
          getWorkshopById(workshopId),
          getUserRegistrations(session.user.id, session.token),
        ]);

        setWorkshop(loadedWorkshop);

        // comprueba en las inscripciones del usuario si alguna coincide con el talle que esta viendo
        const alreadyRegistered = loadedRegistrations.some(
          (registration) => registration.workshopId === workshopId,
        );

        setIsAlreadyRegistered(alreadyRegistered);
      } catch {
        setError("No se ha podido cargar la información del taller.");
      } finally {
        setIsLoading(false);
      }
    }

    void loadWorkshopDetail();
  }, [id, session]);

  async function handleRegistration() {
    if (!session || !workshop) {
      return;
    }

    setError("");
    setIsRegistering(true);

    try {
      await createRegistration(
        {
          numberOfTickets: 1,
          userId: session.user.id,
          workshopId: workshop.id,
          paymentStatus: "PENDING",
        },
        session.token,
      );

      // Al volver al panel, la página se carga de nuevo y recupera la inscripción recién creada desde el backend.
      navigate("/dashboard", {
        state: {
          registrationSuccess: true,
        },
      });
    } catch {
      setError(
        "No se ha podido realizar la inscripción. Puede que ya estés inscrito/a en este taller.",
      );
    } finally {
      setIsRegistering(false);
    }
  }

  function formatStatus(status: string): string {
    if (status === "CONFIRMED") {
      return "Confirmado";
    }

    if (status === "PENDING") {
      return "Pendiente";
    }

    if (status === "CANCELLED") {
      return "Cancelado";
    }

    return status;
  }

  if (isLoading) {
    return <LoadingSpinner message="Cargando taller..." />;
  }

  if (error && !workshop) {
    return <ErrorMessage message={error} />;
  }

  if (!workshop) {
    return <ErrorMessage message="No se ha encontrado el taller." />;
  }

  return (
    <section className="workshop-detail-page">
      <Link className="back-link" to="/dashboard">
        ← Volver a mi espacio
      </Link>

      <article className="workshop-detail-card">
        <div className="detail-heading">
          <p className="summary-title">
            {workshop.online ? "Taller online" : "Taller presencial"}
          </p>

          <h1>{workshop.name}</h1>

          <p className="detail-description">{workshop.description}</p>
        </div>

        <dl className="detail-data">
          <div>
            <dt>Fecha</dt>
            <dd>{formatDate(workshop.startDate)}</dd>
          </div>

          <div>
            <dt>Hora</dt>
            <dd>{workshop.hour}</dd>
          </div>

          <div>
            <dt>Duración</dt>
            <dd>{workshop.durationMinutes} minutos</dd>
          </div>

          <div>
            <dt>Ponente</dt>
            <dd>{workshop.speakerName}</dd>
          </div>

          <div>
            <dt>Precio</dt>
            <dd>{workshop.price.toFixed(2)} €</dd>
          </div>

          <div>
            <dt>Aforo</dt>
            <dd>{workshop.maxCapacity}</dd>
          </div>

          <div>
            <dt>Modalidad</dt>
            <dd>{workshop.online ? "Online" : "Presencial"}</dd>
          </div>

          <div>
            <dt>Estado</dt>
            <dd>{formatStatus(workshop.status)}</dd>
          </div>
        </dl>

        {error && <ErrorMessage message={error} />}

        {isAlreadyRegistered ? (
          <p className="registration-status" role="status">
            Inscrito en este taller
          </p>
        ) : (
          <button
            className="primary-button registration-button"
            type="button"
            onClick={() => void handleRegistration()}
            disabled={isRegistering}
          >
            {isRegistering ? "Realizando inscripción..." : "Inscribirme"}
          </button>
        )}
      </article>
    </section>
  );
}

export default WorkshopDetailPage;
