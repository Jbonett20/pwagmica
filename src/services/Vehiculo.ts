import { AxiosInstance as ApiInstance } from 'axios'

class Vehiculo {
  API: ApiInstance
  constructor (api: ApiInstance) {
    this.API = api
  }

  async listar (tipo: number) {
    try {
      const { data } = await this.API.get(`api/app/vehiculo/tipo/${tipo}`, { params: { totalRegistros: 100 } })
      return data
    } catch (error) {
      console.log(error)
      /* throw new Error(JSON.stringify(error.response.data)) */
    }
  }

  async buscarPorNombre (nombre: string) {
    try {
      console.log('buscar en el servidor ', nombre)
      return 'ok'
      // const { data } = await this.API.get(`api/app/vehiculo/tipo/${tipo}`)
      // return data
      /* eslint-disable */
    } catch (error) {
      console.log(error)
      /* throw new Error(JSON.stringify(error.response.data)) */
    }
  }

  async buscar (vehiculoId: number) {
    try {
      const { data } = await this.API.get(`api/app/vehiculo/${vehiculoId}`)
      return data
    } catch (error) {
      console.log(error)
      /* throw new Error(JSON.stringify(error.response.data)) */
    }
  }

  async getCalculadora (datos: object) {
    try {
      const response = await this.API.post(`/api/app/calculadora`, datos)
      const { data } = response
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }

  async buscarKit () {
    try {
      const response = await this.API.get('/api/app/kit/categoria')
      const { data } = response
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }

  async buscarKitDetalles (tipo: string, modelo: string, emisiones: string) {
    try {
      const response = await this.API.get(`/api/app/${tipo}/?filtro[modelo]=${modelo}&filtro[norma]=${emisiones}`)
      const { data } = response
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }

  async getEmisiones () {
    try {
      const { data } = await this.API.get(`api/app/norma-emision`)
      return data
    } catch (error) {
      console.log(error)
      /* throw new Error(JSON.stringify(error.response.data)) */
    }
  }
}

export default Vehiculo
