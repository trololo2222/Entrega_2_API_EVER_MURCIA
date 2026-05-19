import { useEffect, useState } from 'react'
import CardCharacters from '../../Components/CardCharacters/CardCharacters.jsx'
import Loader from '../../Components/Loader/Loader.jsx'
import ErrorMessage from '../../Components/ErrorMessage/ErrorMessage.jsx'
import { getCharactersBySpecies } from '../../services/rickMortyApi.js'
import './SpeciesPage.css'

const speciesOptions = ['Human', 'Alien', 'Robot', 'Mythological Creature', 'Animal', 'Humanoid']

const SpeciesPage = () => {
  const [species, setSpecies] = useState('Human')
  const [characters, setCharacters] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadBySpecies()
  }, [species, page])

  async function loadBySpecies() {
    try {
      setLoading(true)
      setError('')
      const data = await getCharactersBySpecies(species, page)
      setCharacters(data.results)
      setTotalPages(data.info.pages)
    } catch (err) {
      setCharacters([])
      setTotalPages(1)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function changeSpecies(newSpecies) {
    setSpecies(newSpecies)
    setPage(1)
  }

  return (
    <section className="page-section">
      <div className="page-header species-header">
        <div>
          <span className="page-tag">🧬 Filtro por especie</span>
          <h2>Personajes filtrados</h2>
          <p>Selecciona una especie para consultar personajes usando parámetros de la API.</p>
        </div>
      </div>

      <div className="species-buttons">
        {speciesOptions.map((option) => (
          <button
            key={option}
            className={species === option ? 'species-button active' : 'species-button'}
            onClick={() => changeSpecies(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {loading && <Loader />}
      {!loading && error && <ErrorMessage text={error} />}

      {!loading && !error && (
        <>
          <div className="characters-grid">
            {characters.map((character) => (
              <CardCharacters key={character.id} data={character} />
            ))}
          </div>

          <div className="pagination">
            <button className="btn btn-secondary" disabled={page === 1} onClick={() => setPage(page - 1)}>
              Anterior
            </button>
            <span>Página {page} de {totalPages}</span>
            <button className="btn btn-secondary" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
              Siguiente
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default SpeciesPage
