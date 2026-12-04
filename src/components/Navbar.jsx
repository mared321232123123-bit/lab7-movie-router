import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return <nav className="panel row navbar" aria-label="Основная навигация">
    <NavLink to="/" end>Главная</NavLink>
    <NavLink to="/search">Поиск фильмов</NavLink>
  </nav>
}
