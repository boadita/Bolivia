import { useParams, Link } from "react-router-dom"
import data from "../data/bolivia.json"
import type { Departamento } from "../types/bolivia.ts"
import Navbar from "../components/Navbar"

const DepartamentoPage = () => {
  const { id } = useParams()
  const departamentos = data as Departamento[]

  const departamento = departamentos.find(d => d.id === id)

  if (!departamento) return <p>Departamento no encontrado</p>

  return (
    <div>
      <header className="p-4 bg-yellow-200 text-black flex justify-between">
        <img src={`/img/banderas/${departamento.id}.jpg`} alt="bandera"
          className="w-20 sm:w-32 md:w-40 lg:w-48 h-40 mx-auto md:mx-0"
        />
        <h1 className="text-5xl font-bold text-center mb-6">
          {departamento.NOMBRE}
        </h1>
        <div className="font-bold text-3xl" >
          <img src={`/img/escudos/${departamento.id}.jpg`} alt="escudo"
            className="h-40 mx-auto md:mx-0"
          />
        </div>
      </header>
      <Navbar />
      <main className="p-6 bg-red-500">
        <img
          src={`/img/mapas/${departamento.id}.png`}
          className="h-60 mb-6 mx-auto"
        />

        <h2 className="text-3xl font-semibold mb-4 text-center text-white">
          Provincias
          </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {departamento.PROVINCIAS.map(prov => (
            <Link key={prov.id} to={`/provincia/${prov.id}`}>
              <div className="border rounded-xl p-4 text-center hover:shadow-lg bg-yellow-300">
                <img
                  src={`/img/provincias/${departamento.id}/${prov.id}.png`}
                  alt={prov.NOMBRE}
                  className="h-32 mx-auto mb-3"
                />
                <h3 className="font-semibold text-gray-500">{prov.NOMBRE}</h3>
                <p className="text-sm text-gray-500 font-bold">
                  Capital: {prov.CAPITAL}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

export default DepartamentoPage
