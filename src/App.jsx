import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './Components/Header/Header.jsx'
import NavBar from './Components/NavBar/NavBar.jsx'
import Footer from './Components/Footer/Footer.jsx'
import Home from './Pages/Home/Home.jsx'
import CharactersPage from './Pages/CharactersPage/CharactersPage.jsx'
import SpeciesPage from './Pages/SpeciesPage/SpeciesPage.jsx'
import CharacterDetails from './Pages/CharacterDetails/CharacterDetails.jsx'
import NotFoundPage from './Pages/NotFoundPage/NotFoundPage.jsx'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Header />

        <div id="separador">
          <NavBar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/personajes" element={<CharactersPage />} />
              <Route path="/especies" element={<SpeciesPage />} />
              <Route path="/personaje/:id" element={<CharacterDetails />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
        </div>

        <Footer />
      </div>
    </Router>
  )
}

export default App
