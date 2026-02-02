import { useParams } from "react-router-dom"
import data from "../data/bolivia.json"
import type { Departamento, Provincia } from "../types/bolivia"
import Navbar from "../components/Navbar"

const ProvinciaPage = () => {
  const { id } = useParams<{ id: string }>()

  const departamentos = data as Departamento[]

  const resultado:
    | { departamento: Departamento; provincia: Provincia }
    | undefined = departamentos
      .flatMap(dep =>
        dep.PROVINCIAS.map(prov => ({
          departamento: dep,
          provincia: prov
        }))
      )
      .find(item => item.provincia.id === id)

  if (!resultado) return <p>Provincia no encontrada</p>

  const { departamento, provincia } = resultado

  return (
    <div>
      <header className="p-4 bg-yellow-200 text-black flex justify-between">
        <img src={`/img/banderas/${departamento.id}.jpg`} alt="bandera"
          className="w-20 sm:w-32 md:w-40 lg:w-48 h-40 mx-auto md:mx-0"
        />
        <div className="mx-auto justify-center">
          <h1 className="text-5xl font-bold text-center mb-6">
            Provincia {provincia.NOMBRE}
          </h1>
          <p className="mb-6 text-center font-bold text-2xl">
            Departamento: {departamento.NOMBRE} <br />
            Capital provincial: {provincia.CAPITAL}
          </p>
        </div>
        <div className="font-bold text-3xl" >
          <img src={`/img/escudos/${departamento.id}.jpg`} alt="escudo"
            className="h-40 mx-auto md:mx-0"
          />
        </div>
      </header>
      <Navbar />

      <main className="p-6 bg-red-500">
        <img
          src={`/img/provincias/${departamento.id}/${provincia.id}.png`}
          className="h-60 mb-6 mx-auto"
        />
        <h2 className="text-3xl font-semibold mb-4 text-center text-white">
          Municipios
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {provincia.MUNICIPIOS.map(mun => (
            <div
              key={mun.id}
              className="border rounded-xl p-4 text-center hover:shadow-lg bg-yellow-300"
            >
              <img
                src={`/img/municipios/${departamento.id}/${provincia.id}/${mun.id}.jpg`}
                alt={mun.NOMBRE}
                className="h-32 mx-auto mb-3 object-contain"
              />
              <p className="font-semibold">{mun.NOMBRE}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default ProvinciaPage
