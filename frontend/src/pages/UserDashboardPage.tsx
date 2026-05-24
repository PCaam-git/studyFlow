import { useAuth } from '../auth/AuthContext'

function UserDashboardPage() {
  const { session } = useAuth()

  return (
    <section className="simple-page">
      <h1>Mi panel</h1>

      <p>
        Bienvenido/a, <strong>{session?.user.username}</strong>.
      </p>

      <p>
        Aquí puedes consultar los talleres disponibles y tus inscripciones.
      </p>
    </section>
  )
}

export default UserDashboardPage