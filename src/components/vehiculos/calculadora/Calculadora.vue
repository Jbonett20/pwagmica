<template>
  <v-card class="mx-auto custom-card">

    <v-card-text class="text-center">
      <div class="text-h5 font-weight-medium">
        {{ datosVehiculo?.nombre ? datosVehiculo?.nombre.toUpperCase() : '' }}
      </div>
    </v-card-text>
    <Calculadora @dato-amortizacion="recibirDato" @datos-resumen="recibirResumen"></Calculadora>
    <v-container fluid>
      <tabla-amortizacion :datos="datosAmortizacion" :datos-resumen="datosResumen"></tabla-amortizacion>
    </v-container>
  </v-card>
</template>

<script>
// import axios from '@/utils/axios'
import Calculadora from './Formulario.vue'
import TablaAmortizacion from './TablaAmortizacion.vue'

export default {
  name: 'VideosCursos',
  data () {
    return {
      loading: false,
      datosVehiculo: {},
      datosAmortizacion: [],
      datosResumen: {},
      id: 0
    }
  },
  mounted () {
    this.getData()
  },
  components: {
    Calculadora,
    TablaAmortizacion
  },
  methods: {
    async getData () {
      this.id = this.$route.params.id
      this.datosVehiculo = JSON.parse(localStorage.getItem('vehiculo'))
    },
    recibirDato (item) {
      this.datosAmortizacion = item
    },
    recibirResumen (resumen) {
      this.datosResumen = resumen
    }
  }
}
</script>

<style scoped>
.custom-sheet-border {
  border: 3px solid #42a5f5; /* borde más grueso y color personalizado */
  border-radius: 16px;        /* radio personalizado */
}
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
