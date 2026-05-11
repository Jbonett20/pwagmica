<template>
  <v-card class="mx-auto custom-card">
    <v-card-text class="text-center">
      <div class="text-h5 font-weight-medium">
        {{ datosVehiculo?.nombre.toUpperCase() }}
      </div>
    </v-card-text>
    <!-- lista vehiculo -->
    <lista-vehiculo :idVehiculo="idVehiculo_uno" :tipo="tipo" @datosVehiculoDos="getDatosVehiculoDos"></lista-vehiculo>
    <!-- lista vehiculo -->
    <!-- Lista tecnologia -->
    <lista-tecnologia @tipoTecnologia="getTecnologia"></lista-tecnologia>
    <!-- Lista tecnologia -->
    <!-- <v-divider :thickness="20" class="border-opacity-100" color="#0fa7bf"></v-divider> -->

    <v-container fluid>
      <datos-comparar
      :idVehiculoUno="idVehiculo_uno"
      :datosVehiculoDos="datosVehiculoDos"
      :tecnologia="selectTecnologia"
      v-if="idVehiculo_uno && selectTecnologia && Object.keys(datosVehiculoDos).length">
    </datos-comparar>
    </v-container>
  </v-card>
</template>

<script>
import ListaVehiculo from './ListaVehiculo.vue'
import ListaTecnologia from './ListaTecnologia.vue'
import DatosComparar from './DatosComparar.vue'

export default {
  name: 'CompararVehiculo',
  data () {
    return {
      loading: false,
      idVehiculo_uno: 0,
      tipo: 0,
      datosVehiculoDos: {},
      selectTecnologia: '',
      datosVehiculo: {
        nombre: 'Vehiculo'
      }
    }
  },
  components: {
    ListaVehiculo,
    ListaTecnologia,
    DatosComparar
  },
  created () {
    this.getData()
  },
  methods: {
    async getData () {
      this.idVehiculo_uno = Number(this.$route.params.id)
      this.datosVehiculo = JSON.parse(localStorage.getItem('vehiculo'))
      this.tipo = this.datosVehiculo.tipovehiculoid
    },
    async getDatosVehiculoDos (item) {
      this.datosVehiculoDos = item
    },
    async getTecnologia (item) {
      this.selectTecnologia = item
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
