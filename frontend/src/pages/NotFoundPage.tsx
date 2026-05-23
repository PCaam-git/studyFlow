import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="simple-page">
      <h1>Página no encontrada</h1>

      <p>La dirección solicitada no existe en studyFlow.</p>

      <Link className="primary-button" to="/">
        Volver al inicio
      </Link>
    </section>
  )
}

export default NotFoundPage