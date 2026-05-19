import { useEffect, useState } from 'react'
import CardCharacters from '../../Components/CardCharacters/CardCharacters.jsx'
import Loader from '../../Components/Loader/Loader.jsx'
import ErrorMessage from '../../Components/ErrorMessage/ErrorMessage.jsx'
import { getCharacters } from '../../services/rickMortyApi.js'
import './CharactersPage.css'

const CharactersPage = () => {
  const [characters, setCharacters] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadCharacters()
  }, [page, search])

  async function loadCharacters() {
    try {
      setLoading(true)
      setError('')

      const data = await getCharacters(page, search)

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

  function handleSearch(event) {
    event.preventDefault()
    setPage(1)
    setSearch(input.trim())
  }

  function clearSearch() {
    setInput('')
    setSearch('')
    setPage(1)
  }

  function nextPage() {
    if (page < totalPages) {
      setPage(page + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function previousPage() {
    if (page > 1) {
      setPage(page - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <section className="characters-page">
      <div className="characters-bg"></div>

      <div className="characters-hero">
        <div className="hero-info">
          <span className="page-tag">👽 Base de datos interdimensional</span>

          <h2>Personajes del multiverso</h2>

          <p>
            Explora los personajes de Rick and Morty, consulta su especie, estado,
            género y accede a su información detallada desde una API REST pública.
          </p>

          <div className="hero-stats">
            <div>
              <strong>{characters.length}</strong>
              <span>Mostrados</span>
            </div>

            <div>
              <strong>{page}</strong>
              <span>Página actual</span>
            </div>

            <div>
              <strong>{totalPages}</strong>
              <span>Total páginas</span>
            </div>
          </div>
        </div>

        <form className="search-panel" onSubmit={handleSearch}>
          <label htmlFor="searchCharacter">Buscar personaje</label>

          <div className="search-control">
            <input
              id="searchCharacter"
              type="text"
              placeholder="Ej: Rick, Morty, Summer..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />

            <button className="search-button" type="submit">
              Buscar
            </button>
          </div>

          {search && (
            <button className="clear-button" type="button" onClick={clearSearch}>
              Limpiar búsqueda: {search}
            </button>
          )}
        </form>
      </div>

      {loading && <Loader />}

      {!loading && error && (
        <div className="characters-error">
          <ErrorMessage text={error} />
          <button className="retry-button" type="button" onClick={clearSearch}>
            Volver a mostrar todos
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="characters-toolbar">
            <div>
              <span>Resultados encontrados</span>
              <strong>{characters.length} personajes</strong>
            </div>

            <div className="page-indicator">
              Página {page} de {totalPages}
            </div>
          </div>

          <div className="characters-grid">
            {characters.map((character) => (
              <CardCharacters key={character.id} data={character} />
            ))}
          </div>

          <div className="pagination">
            <button
              className="pagination-btn"
              disabled={page === 1}
              onClick={previousPage}
            >
              ← Anterior
            </button>

            <span className="pagination-current">
              {page} / {totalPages}
            </span>

            <button
              className="pagination-btn"
              disabled={page === totalPages}
              onClick={nextPage}
            >
              Siguiente →
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default CharactersPage