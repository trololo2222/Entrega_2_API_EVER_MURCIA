import { Link } from 'react-router-dom'
import './CardCharacters.css'

const CardCharacters = ({ data }) => {
  const statusClass = data.status.toLowerCase()

  return (
    <article className="character-card">
      <div className="character-img-box">
        <img src={data.image} alt={data.name} className="character-img" />
        <span className={`character-status ${statusClass}`}>{data.status}</span>
      </div>

      <div className="character-body">
        <h2 className="character-name">{data.name}</h2>
        <p className="character-species">{data.species}</p>

        <div className="character-info">
          <div>
            <span>Género</span>
            <strong>{data.gender}</strong>
          </div>
          <div>
            <span>Origen</span>
            <strong>{data.origin?.name || 'Desconocido'}</strong>
          </div>
        </div>

        <Link className="character-button" to={`/personaje/${data.id}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  )
}

export default CardCharacters
