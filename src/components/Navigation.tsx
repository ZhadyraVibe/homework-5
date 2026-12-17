import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <nav className="flex flex-wrap gap-2" aria-label="Главная навигация">
      <NavLink
        className={({ isActive }) => isActive
          ? 'rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white'
          : 'rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200'}
        to="/"
        end
      >
        Каталог
      </NavLink>
      <NavLink
        className={({ isActive }) => isActive
          ? 'rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white'
          : 'rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200'}
        to="/favorites"
      >
        Избранное ({favoritesCount})
      </NavLink>
    </nav>
  )
}
