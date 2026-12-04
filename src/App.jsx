import { Link, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import HomePage from './pages/HomePage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import MovieDetailsPage from './pages/MovieDetailsPage.jsx'

export default function App() {
  return <main className="stack">
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/movie/:id" element={<MovieDetailsPage />} />
      <Route path="*" element={<section><h1>Страница не найдена</h1><Link to="/">На главную</Link></section>} />
    </Routes>
  </main>
}
