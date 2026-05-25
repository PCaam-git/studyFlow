import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import SummaryCard from "../components/SummaryCard";
import { getUserRegistrations } from "../services/registrationApi";
import { getWorkshops } from "../services/workshopApi";
import type { UserRegistration } from "../types/registration";
import type { Workshop } from "../types/workshop";
import {
  filterAndSortWorkshops,
  formatDate,
  getNextRegistration,
  type DateOrder,
  type ModalityFilter,
} from "../utils/dashboardUtils";

function UserDashboardPage() {
  const { session } = useAuth();

  const location = useLocation();

  const registrationSuccess = location.state?.registrationSuccess === true;

  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [registrations, setRegistrations] = useState<UserRegistration[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const [modalityFilter, setModalityFilter] = useState<ModalityFilter>("ALL");
  const [dateOrder, setDateOrder] = useState<DateOrder>("ASC");

  useEffect(() => {
    async function loadDashboardData() {
      if (!session) {
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        // promise.all carga a la vez las peticiones de talleres y registros
        const [loadedWorkshops, loadedRegistrations] = await Promise.all([
          getWorkshops(),
          getUserRegistrations(session.user.id, session.token),
        ]);

        setWorkshops(loadedWorkshops);
        setRegistrations(loadedRegistrations);
      } catch {
        setError("No se han podido cargar los datos de tu panel.");
      } finally {
        setIsLoading(false);
      }
    }

    void loadDashboardData();
  }, [session]);

  const visibleWorkshops = filterAndSortWorkshops(
    workshops,
    query,
    modalityFilter,
    dateOrder,
  );

  const nextRegistration = getNextRegistration(registrations);

  if (isLoading) {
    return <LoadingSpinner message="Cargando tu panel..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <section className="dashboard-page">
      <div className="dashboard-heading">
        <h1>Mi espacio</h1>

        <p>
          Hola, <strong>{session?.user.username}</strong>. Aquí puedes consultar
          los talleres disponibles y revisar tus inscripciones.
        </p>
      </div>

      {registrationSuccess && (
        <p className="success-message dashboard-success-message" role="status">
          Tu inscripción se ha realizado correctamente.
        </p>
      )}

      <div className="user-summary-layout">
        <article className="next-workshop-card">
          <p className="summary-title">Tu próximo taller</p>

          {nextRegistration ? (
            <>
              <h2>{nextRegistration.workshopName}</h2>

              <p className="next-workshop-date">
                {formatDate(nextRegistration.workshopStartDate)}
              </p>

              <Link
                className="secondary-button detail-link"
                to={`/workshops/${nextRegistration.workshopId}`}
              >
                Ver detalle
              </Link>
            </>
          ) : (
            <p className="empty-highlight">No tienes ningún taller pendiente</p>
          )}
        </article>

        <div className="summary-cards">
          <SummaryCard
            title="Talleres para explorar"
            value={workshops.length}
          />
          <SummaryCard title="Mis inscripciones" value={registrations.length} />
        </div>
      </div>

      <section className="dashboard-section">
        <div className="section-heading">
          <h2>Explorar talleres</h2>

          <p>Encuentra el taller que mejor se adapte a ti.</p>
        </div>

        <div className="filters" aria-label="Filtros de talleres">
          <div className="filter-field filter-search">
            <label htmlFor="workshop-query">Buscar</label>
            <input
              id="workshop-query"
              type="text"
              value={query}
              placeholder="Buscar por nombre..."
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <div className="filter-field">
            <label htmlFor="modality-filter">Modalidad</label>
            <select
              id="modality-filter"
              value={modalityFilter}
              onChange={(event) =>
                setModalityFilter(event.target.value as ModalityFilter)
              }
            >
              <option value="ALL">Todas</option>
              <option value="ONLINE">Online</option>
              <option value="PRESENTIAL">Presencial</option>
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="date-order">Ordenar por fecha</label>
            <select
              id="date-order"
              value={dateOrder}
              onChange={(event) =>
                setDateOrder(event.target.value as DateOrder)
              }
            >
              <option value="ASC">Más próximos primero</option>
              <option value="DESC">Más lejanos primero</option>
            </select>
          </div>
        </div>

        {workshops.length === 0 && (
          <p className="empty-message">No hay talleres disponibles.</p>
        )}

        {workshops.length > 0 && visibleWorkshops.length === 0 && (
          <p className="empty-message">
            No se han encontrado talleres con los filtros seleccionados.
          </p>
        )}

        {visibleWorkshops.length > 0 && (
          <div className="table-container">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Taller</th>
                  <th>Fecha</th>
                  <th>Modalidad</th>
                  <th>Precio</th>
                  <th>Acción</th>
                </tr>
              </thead>

              <tbody>
                {visibleWorkshops.map((workshop) => (
                  <tr key={workshop.id}>
                    <td>{workshop.name}</td>
                    <td>{formatDate(workshop.startDate)}</td>
                    <td>{workshop.online ? "Online" : "Presencial"}</td>
                    <td>{workshop.price.toFixed(2)} €</td>
                    <td>
                      <Link
                        className="table-link"
                        to={`/workshops/${workshop.id}`}
                      >
                        Ver detalle
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <h2>Mis inscripciones</h2>

          <p>Consulta los talleres a los que te has inscrito.</p>
        </div>

        {registrations.length === 0 ? (
          <p className="empty-message">Todavía no tienes inscripciones.</p>
        ) : (
          <div className="table-container">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Taller</th>
                  <th>Fecha del taller</th>
                  <th>Fecha de inscripción</th>
                  <th>Acción</th>
                </tr>
              </thead>

              <tbody>
                {registrations.map((registration) => (
                  <tr key={registration.registrationId}>
                    <td>{registration.workshopName}</td>
                    <td>{formatDate(registration.workshopStartDate)}</td>
                    <td>{formatDate(registration.registrationDate)}</td>
                    <td>
                      <Link
                        className="table-link"
                        to={`/workshops/${registration.workshopId}`}
                      >
                        Ver detalle
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </section>
  );
}

export default UserDashboardPage;
