<template>
  <v-card class="mx-auto custom-card">
    <v-card-text class="text-center">
        <div class="text-h5 font-weight-medium">
          {{ datosMostrar?.titulo.toUpperCase() }}
        </div>
        <div class="text-h7 font-weight-medium">
          {{ datosVehiculo?.nombre.toUpperCase() }}
        </div>
    </v-card-text>
    <v-sheet class="mx-auto" max-width="600">
      <v-slide-group v-model="emisiones" show-arrows>
        <v-btn
          v-for="n in arrayEmisiones"
          :key="n.normaemisionid"
          :value="n.nombre"
          class="ma-2"
          rounded
          :color="emisiones === n.nombre ? '#0fa7bf' : undefined"
          @click="getBuscar(n)"
        >
          {{ n.nombre }}
        </v-btn>
      </v-slide-group>
    </v-sheet>

    <v-container fluid>
      <div v-for="item,key in datosKit" :key="key">
        <v-divider
          :thickness="20"
          class="border-opacity-100"
          color="#0fa7bf"
        ></v-divider>
        <v-simple-table class="text-caption" density="compact">
          <tbody>
            <tr v-for="x in datosMostrar.datos" :key="x.titulo">
              <th class="text-justify">{{ x.titulo }}</th>
              <td class="text-right">{{ item[x.value] }}</td>
            </tr>
          </tbody>
        </v-simple-table>
        <v-divider
          :thickness="20"
          class="border-opacity-100 mt-4"
          color="#0fa7bf"
        ></v-divider>
      </div>
    </v-container>
  </v-card>
</template>

<script>
import axios from '@/utils/axios'
import Vehiculo from '@/services/Vehiculo'

export default {
  name: 'KitDetalles',
  data () {
    return {
      loading: false,
      idVehiculo: '',
      tipo: '',
      modelo: '',
      emisiones: '',
      arrayEmisiones: [],
      datosVehiculo: {
        nombre: 'Vehiculo'
      },
      datosMostrar: {
        titulo: 'KIt detalles'
      },
      datosKit: [],
      datosGenerales: [
        {
          titulo: 'FRENOS',
          tipo: 'kit/freno',
          datos: [
            { titulo: 'Sistema', value: 'sistema' },
            { titulo: 'Descripción', value: 'descripcion' },
            { titulo: 'Código Genuino', value: 'codigogenuino' },
            { titulo: 'Código Alternativo', value: 'codigoalternativo' },
            { titulo: 'Cantidad', value: 'cantidad' },
            { titulo: 'Modelo', value: 'modelo' },
            { titulo: 'Norma', value: 'norma' },
            { titulo: 'Año Desde', value: 'desde' },
            { titulo: 'Año Hasta', value: 'hasta' },
            { titulo: 'Tipo Motor', value: 'tipomotor' }
          ]
        },
        {
          titulo: 'FLUIDOS',
          tipo: 'kit/fluido',
          datos: [
            { titulo: 'Tipo Aceite', value: 'tipoaceite' },
            { titulo: 'Aplicación', value: 'aplicacion' },
            { titulo: 'Parte ACDelco', value: 'npacdelco' },
            { titulo: 'Descripción', value: 'descripcion' }
          ]
        },
        {
          titulo: 'TERMOSTATOS',
          tipo: 'kit/termostato',
          datos: [
            { titulo: 'Descripcion', value: 'descripcion' },
            { titulo: 'Codigo Genuino', value: 'codigogenuino' },
            { titulo: 'Cantidad', value: 'cantidad' },
            { titulo: 'Modelo', value: 'modelo' },
            { titulo: 'Norma', value: 'norma' },
            { titulo: 'Año Desde', value: 'desde' },
            { titulo: 'Año Hasta', value: 'hasta' },
            { titulo: 'Tipo Motor', value: 'tipomotor' }
          ]
        },
        {
          titulo: 'SUSPENSIÓN',
          tipo: 'kit/suspension',
          datos: [
            { titulo: 'Descripción', value: 'descripcion' },
            { titulo: 'Código Genuino', value: 'codigogenuino' },
            { titulo: 'Código Alternativo', value: 'codigoalternativo' },
            { titulo: 'Cantidad', value: 'cantidad' },
            { titulo: 'Modelo', value: 'modelo' },
            { titulo: 'Norma', value: 'norma' },
            { titulo: 'Año Desde', value: 'desde' },
            { titulo: 'Año Hasta', value: 'hasta' },
            { titulo: 'Tipo Motor', value: 'tipomotor' }
          ]
        },
        {
          titulo: 'CORREAS',
          tipo: 'kit/correa',
          datos: [
            { titulo: 'Descripción', value: 'descripcion' },
            { titulo: 'Código Genuino', value: 'codigogenuino' },
            { titulo: 'Código Alternativo', value: 'codigoalternativo' },
            { titulo: 'Cantidad', value: 'cantidad' },
            { titulo: 'Modelo', value: 'modelo' },
            { titulo: 'Norma', value: 'norma' },
            { titulo: 'Año Desde', value: 'desde' },
            { titulo: 'Año Hasta', value: 'hasta' },
            { titulo: 'Tipo Motor', value: 'tipomotor' }
          ]
        },
        {
          titulo: 'EMPAQUES MOTOR',
          tipo: 'kit/motor',
          datos: [
            { titulo: 'Descripción', value: 'descripcion' },
            { titulo: 'Código Genuino', value: 'codigogenuino' },
            { titulo: 'Cantidad', value: 'cantidad' },
            { titulo: 'Modelo', value: 'modelo' },
            { titulo: 'Norma', value: 'norma' },
            { titulo: 'Año Desde', value: 'desde' },
            { titulo: 'Año Hasta', value: 'hasta' },
            { titulo: 'Tipo Motor', value: 'tipomotor' }
          ]
        },
        {
          titulo: 'FILTRACIÓN DE AIRE',
          tipo: 'kit/aire/filtracion',
          datos: [
            { titulo: 'Descripción', value: 'descripcion' },
            { titulo: 'Código Genuino', value: 'codigogenuino' },
            { titulo: 'Código Alternativo', value: 'codigoalternativo' },
            { titulo: 'Parte ACDelco', value: 'npacdelco' },
            { titulo: 'Modelo', value: 'modelo' },
            { titulo: 'Norma', value: 'norma' },
            { titulo: 'Año Desde', value: 'desde' },
            { titulo: 'Año Hasta', value: 'hasta' },
            { titulo: 'Tipo Motor', value: 'tipomotor' }
          ]
        },
        {
          titulo: 'FILTRACIÓN DE ACEITE',
          tipo: 'kit/aceite/filtracion',
          datos: [
            { titulo: 'Código Genuino', value: 'codigogenuino' },
            { titulo: 'Código Alternativo', value: 'codigoalternativo' },
            { titulo: 'Parte ACDelco', value: 'npacdelco' },
            { titulo: 'Modelo', value: 'modelo' },
            { titulo: 'Norma', value: 'norma' },
            { titulo: 'Año Desde', value: 'desde' },
            { titulo: 'Año Hasta', value: 'hasta' },
            { titulo: 'Tipo Motor', value: 'tipomotor' }
          ]
        },
        {
          titulo: 'FILTRACIÓN COMBUSTIBLE',
          tipo: 'kit/combustible/filtracion',
          datos: [
            { titulo: 'Descripción', value: 'descripcion' },
            { titulo: 'Código Genuino', value: 'codigogenuino' },
            { titulo: 'Código Alternativo', value: 'codigoalternativo' },
            { titulo: 'Parte ACDelco', value: 'npacdelco' },
            { titulo: 'Modelo', value: 'modelo' },
            { titulo: 'Norma', value: 'norma' },
            { titulo: 'Año Desde', value: 'desde' },
            { titulo: 'Año Hasta', value: 'hasta' },
            { titulo: 'Tipo Motor', value: 'tipomotor' }
          ]
        },
        {
          titulo: 'FILTRACIÓN',
          tipo: 'kit/filtracion',
          datos: [
            { titulo: 'Código Genuino', value: 'codigogenuino' },
            { titulo: 'Código Alternativo', value: 'codigoalternativo' },
            { titulo: 'Parte ACDelco', value: 'npacdelco' },
            { titulo: 'Modelo', value: 'modelo' },
            { titulo: 'Norma', value: 'norma' },
            { titulo: 'Año Desde', value: 'desde' },
            { titulo: 'Año Hasta', value: 'hasta' },
            { titulo: 'Tipo Motor', value: 'tipomotor' }
          ]
        }
      ]
    }
  },
  mounted () {
    this.getData()
  },
  methods: {
    async getData () {
      this.idVehiculo = this.$route.params.id
      this.tipo = this.$route.query.tipo
      /* eslint-disable */
      this.datosMostrar = this.datosGenerales.find(x => x.tipo == this.tipo)
      this.datosVehiculo = JSON.parse(localStorage.getItem('vehiculo'))
      this.modelo = this.datosVehiculo.modelo
      this.emisiones = this.datosVehiculo.normaemision
      const ObjVehiculo = new Vehiculo(axios)
      const { datos: datosEmisiones } = await ObjVehiculo.getEmisiones()
      this.arrayEmisiones = datosEmisiones
      const { datos } = await ObjVehiculo.buscarKitDetalles(this.tipo,this.modelo,this.emisiones)
      this.datosKit = datos
    },

    async getBuscar (item) {
      this.emisiones = item.nombre;
      const ObjVehiculo = new Vehiculo(axios)
      const { datos } = await ObjVehiculo.buscarKitDetalles(this.tipo,this.modelo,this.emisiones)
      this.datosKit = datos
    }
  }
}
</script>

<style scoped>
.custom-card {
  width: 100%;
  max-width: 375px;
}

@media (min-width: 600px) {
  .custom-card {
    max-width: 550px;
  }
}

@media (min-width: 960px) {
  .custom-card {
    max-width: 700px;
  }
}
</style>
