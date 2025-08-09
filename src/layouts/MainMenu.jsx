import { routes } from '@/router'
import { NavLink } from 'react-router'

function MainMenu() {
  return (
    <nav className="flex gap-6 font-medium text-lg">
      {routes[0].children.map((r, index) => (
        <li key={index} className="list-none">
          <NavLink
            to={r.path ?? ''}
            className={({ isActive }) =>
              `transition-colors duration-200 
              text-gray-800 hover:underline
              ${isActive ? 'font-semibold text-red-500' : ''}`
            }
          >
            {r.handler.title}
          </NavLink>
        </li>
      ))}
    </nav>
  )
}

export default MainMenu
