import { Link } from "react-router-dom"
import data from "../data/bolivia.json"
import type { Departamento } from "../types/bolivia"

const Navbar = () => {
  const departamentos = data as Departamento[]

  return (
    <nav className="bg-green-500 text-white px-6 py-3 flex items-center justify-between">

      {/* Links */}
      <ul className="flex items-center gap-6">
        <li>
          <Link to="/" className="font-bold block px-4 py-2 text-white hover:bg-gray-100">
            INICIO
          </Link>
          </li>
          {departamentos.map(dep => (
              <li key={dep.id}>
                <Link
                  to={`/departamento/${dep.id}`}
                  className="font-bold block px-4 py-2 text-white hover:bg-gray-100"
                >
                  {dep.NOMBRE}
                </Link>
              </li>
            ))}
      </ul>
    </nav>
  )
}

export default Navbar
