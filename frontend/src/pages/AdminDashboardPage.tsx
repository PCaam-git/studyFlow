import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import SummaryCard from "../components/SummaryCard";
import { getAllRegistrations } from "../services/registrationApi";
import type { AdminRegistration } from "../types/registration";
import {
  calculateReservedPlaces,
  countPendingPayments,
  filterAndSortAdminRegistrations,
  formatDate,
  formatPaymentStatus,
  type PaymentFilter,
  type WorkshopOrder,
} from "../utils/dashboardUtils";

function AdminDashboardPage() {
  // La sesión contiene el token de administrador necesario
  // para consultar todas las inscripciones.
  const { session } = useAuth();

  const [registrations, setRegistrations] = useState<AdminRegistration[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Estados locales de los controles del panel administrativo.
  const [query, setQuery] = useState("");
  const [paymentFilter, setPaymentFilter] =
    useState<PaymentFilter>("ALL");
  const [workshopOrder, setWorkshopOrder] =
    useState<WorkshopOrder>("ASC");

  useEffect(() => {
    async function loadRegistrations() {
      if (!session) {
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        const loadedRegistrations = await getAllRegistrations(session.token);

        setRegistrations(loadedRegistrations);
      } catch {
        setError("No se han podido cargar las inscripciones registradas.");
      } finally {
        setIsLoading(false);
      }
    }

    void loadRegistrations();
  }, [session]);

  const visibleRegistrations = filterAndSortAdminRegistrations(
    registrations,
    query,
    paymentFilter,
    workshopOrder,
  );

  const pendingPayments = countPendingPayments(registrations);
  const reservedPlaces = calculateReservedPlaces(registrations);

  if (isLoading) {
    return <LoadingSpinner message="Cargando inscripciones..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <section className="dashboard-page">
      <div className="dashboard-heading">
        <h1>Administración</h1>

      </div>

      <div className="admin-summary-layout">
        <article className="priority-card">
          <p className="summary-title">Seguimiento prioritario</p>

          <p className="priority-value">{pendingPayments}</p>

          <p className="priority-label">
            {pendingPayments === 1
              ? "pago pendiente"
              : "pagos pendientes"}
          </p>

          <p className="priority-description">
            {pendingPayments === 0
              ? "No hay inscripciones pendientes de revisión."
              : "Requieren revisión administrativa."}
          </p>
        </article>

        <div className="summary-cards">
          <SummaryCard
            title="Inscripciones registradas"
            value={registrations.length}
          />

          <SummaryCard title="Plazas reservadas" value={reservedPlaces} />
        </div>
      </div>

      <section className="dashboard-section">
        <div className="section-heading">
          <h2>Inscripciones registradas</h2>
        </div>

        <div className="filters" aria-label="Filtros de inscripciones">
          <div className="filter-field filter-search">
            <label htmlFor="registration-query">Buscar</label>
            <input
              id="registration-query"
              type="text"
              value={query}
              placeholder="Buscar usuario o taller..."
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <div className="filter-field">
            <label htmlFor="payment-filter">Pago</label>
            <select
              id="payment-filter"
              value={paymentFilter}
              onChange={(event) =>
                setPaymentFilter(event.target.value as PaymentFilter)
              }
            >
              <option value="ALL">Todos</option>
              <option value="PENDING">Pendientes</option>
              <option value="PAID">Pagados</option>
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="workshop-order">Ordenar por nombre</label>
            <select
              id="workshop-order"
              value={workshopOrder}
              onChange={(event) =>
                setWorkshopOrder(event.target.value as WorkshopOrder)
              }
            >
              <option value="ASC">Taller A-Z</option>
              <option value="DESC">Taller Z-A</option>
            </select>
          </div>
        </div>

        {registrations.length === 0 && (
          <p className="empty-message">No hay inscripciones registradas.</p>
        )}

        {registrations.length > 0 && visibleRegistrations.length === 0 && (
          <p className="empty-message">
            No se han encontrado inscripciones con los filtros seleccionados.
          </p>
        )}

        {visibleRegistrations.length > 0 && (
          <div className="table-container">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>Taller</th>
                  <th>Fecha de inscripción</th>
                  <th>Plazas</th>
                  <th>Pago</th>
                </tr>
              </thead>

              <tbody>
                {visibleRegistrations.map((registration) => (
                  <tr key={registration.id}>
                    <td>{registration.username}</td>
                    <td>{registration.workshopName}</td>
                    <td>{formatDate(registration.registrationDate)}</td>
                    <td>{registration.numberOfTickets}</td>
                    <td>
                      <span
                        className={
                          registration.paymentStatus === "PENDING"
                            ? "payment-status payment-pending"
                            : "payment-status payment-paid"
                        }
                      >
                        {formatPaymentStatus(registration.paymentStatus)}
                      </span>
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

export default AdminDashboardPage;