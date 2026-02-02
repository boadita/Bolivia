import data from "../data/bolivia.json"
import type { Departamento } from "../types/bolivia.ts"
import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"

const Home = () => {
  const departamentos = data as Departamento[]

  return (
    <div>
      <header className="p-4 bg-yellow-200 text-black flex justify-between">
        <img src="/img/bolivia.jpg" alt="mapa"
          className="w-20 sm:w-32 md:w-40 lg:w-48 h-40 mx-auto md:mx-0"
        />
        <h1 className="text-5xl font-bold text-center mb-6">
          BOLIVIA
        </h1>
        <div className="font-bold text-3xl" >
          <img src="/img/Escudo-de-Bolivia.gif" alt="escudo"
            className="h-40 mx-auto md:mx-0"
          />
        </div>
      </header>
      <Navbar />
      <main className="p-6 bg-red-500">
        <img src="/img/Mapa-de-Bolivia.png" alt="mapa"
          className="h-60 mb-6 mx-auto"
        />
        <h2 className="text-3xl font-semibold mb-4 text-center text-white">
          DEPARTAMENTOS
          </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {departamentos.map(dep => (
            <Link key={dep.id} to={`/departamento/${dep.id}`}>
              <div className="border rounded-xl p-4 text-center hover:shadow-lg bg-yellow-300">
                <img
                  src={`/img/banderas/${dep.id}.jpg`}
                  alt={dep.NOMBRE}
                  className="h-32 mx-auto mb-3"
                />
                <h2 className="font-semibold text-gray-500">{dep.NOMBRE}</h2>
                <p className="text-sm text-gray-500 font-bold">
                  Capital: {dep.CAPITAL}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Home
