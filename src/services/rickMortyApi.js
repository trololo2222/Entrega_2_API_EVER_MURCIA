const API_URL = 'https://rickandmortyapi.com/api'

async function request(endpoint, errorMessage) {
  const response = await fetch(`${API_URL}${endpoint}`)

  if (!response.ok) {
    throw new Error(errorMessage)
  }

  return response.json()
}

export function getCharacters(page = 1, name = '') {
  const params = new URLSearchParams({ page })

  if (name.trim() !== '') {
    params.append('name', name.trim())
  }

  return request(`/character?${params.toString()}`, 'No se encontraron personajes con esa búsqueda.')
}

export function getCharactersBySpecies(species, page = 1) {
  const params = new URLSearchParams({ species, page })
  return request(`/character?${params.toString()}`, 'No se encontraron personajes para esa especie.')
}

export function getCharacterById(id) {
  return request(`/character/${id}`, 'No se pudo cargar el detalle del personaje.')
}
