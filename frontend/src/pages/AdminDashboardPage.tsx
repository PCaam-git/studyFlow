import { useAuth } from '../auth/AuthContext'

function AdminDashboardPage() {
  const { session } = useAuth()

  return (
    <section className="simple-page">
      <h1>Panel de administración</h1>

      <p>
        Sesión iniciada como <strong>{session?.user.username}</strong>.
      </p>

      <p>
        Aquí consultar todas las inscripciones a los talleres.
      </p>
    </section>
  )
}

export default AdminDashboardPage