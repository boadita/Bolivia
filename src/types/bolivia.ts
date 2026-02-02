export interface Municipio {
  id: string
  NOMBRE: string
}

export interface Provincia {
  id: string
  NOMBRE: string
  CAPITAL: string
  MUNICIPIOS: Municipio[]
}

export interface Departamento {
  id: string
  NOMBRE: string
  CAPITAL: string
  PROVINCIAS: Provincia[]
}
