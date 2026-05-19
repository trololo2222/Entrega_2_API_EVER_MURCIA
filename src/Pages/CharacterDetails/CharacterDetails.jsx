import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Loader from '../../Components/Loader/Loader.jsx'
import ErrorMessage from '../../Components/ErrorMessage/ErrorMessage.jsx'
import { getCharacterById } from '../../services/rickMortyApi.js'
import './CharacterDetails.css'

const CharacterDetails = () => {
  const { id } = useParams()
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadCharacter()
  }, [id])

  async function loadCharacter() {
    try {
      setLoading(true)
      setError('')

      const data = await getCharacterById(id)

      setCharacter(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="details-container">
        <Loader />
      </section>
    )
  }

  if (error) {
    return (
      <section className="details-container">
        <ErrorMessage text={error} />
      </section>
    )
  }

  const statusClass = character.status.toLowerCase()

  return (
    <section className="details-container">
      <div className="details-bg"></div>

      <article className="details-card">
        <div className="details-image-area">
          <div className="details-portal"></div>

          <div className="details-image-box">
            <img src={character.image} alt={character.name} className="details-img" />

            <span className={`details-status ${statusClass}`}>
              <span></span>
              {character.status}
            </span>

            <span className="details-id">#{character.id}</span>
          </div>
        </div>

        <div className="details-info">
          <span className="page-tag">🧬 Expediente interdimensional</span>

          <h2>{character.name}</h2>

          <p>
            Información completa del personaje seleccionado desde la API pública
            de Rick and Morty.
          </p>

          <div className="details-main-data">
            <div>
              <span>Especie</span>
              <strong>{character.species}</strong>
            </div>

            <div>
              <span>Género</span>
              <strong>{character.gender}</strong>
            </div>
          </div>

          <div className="details-list">
            <div>
              <span>Estado</span>
              <strong>{character.status}</strong>
            </div>

            <div>
              <span>Origen</span>
              <strong>{character.origin?.name || 'Desconocido'}</strong>
            </div>

            <div>
              <span>Ubicación actual</span>
              <strong>{character.location?.name || 'Desconocida'}</strong>
            </div>

            <div>
              <span>Episodios registrados</span>
              <strong>{character.episode?.length || 0}</strong>
            </div>
          </div>

          <div className="details-actions">
            <Link className="details-button primary" to="/personajes">
              ← Volver a personajes
            </Link>

            <Link className="details-button secondary" to="/especies">
              Filtrar especies
            </Link>
          </div>
        </div>
      </article>
    </section>
  )
}

export default CharacterDetails