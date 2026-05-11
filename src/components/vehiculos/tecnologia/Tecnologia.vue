<template>
    <v-card class="mx-auto custom-card">
      <v-img
        class="text-white"
        height="250px"
        :src="datosVehiculo.imagen ? url + datosVehiculo.imagen : imageSrc"
        contain
      ></v-img>

      <v-card-text class="text-center">
        <div class="text-h5 font-weight-medium">
          {{ datosVehiculo?.nombre ? datosVehiculo.nombre.toUpperCase() : '' }}
        </div>
      </v-card-text>

      <v-container fluid>
        <v-row dense>
          <v-col
            v-for="n in datos"
            :key="n.titulo"
            cols="3"
            class="text-center"
          >
            <v-sheet
              rounded="lg"
              :elevation="24"
              class="mx-auto bgPrimary d-flex flex-column align-center justify-center"
              color="surface-variant-alt"
              height="96"
              @click="getRouter(n)"
            >
              <v-img
                :src="n.imagen"
                max-width="32"
                max-height="32"
                class="my-colored-img"
                contain
              ></v-img>
              <div class="text-center text-caption mt-1">
                {{ n.titulo }}
              </div>
            </v-sheet>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
</template>

<script>
// import axios from '@/utils/axios'
export default {
  name: 'VideosCursos',
  data () {
    return {
      loading: false,
      datosVehiculo: {},
      url: 'https://gmicaintelligence.com/backend_php_pwa_gmica/uploads/vehiculos/',
      imageSrc: require('@/assets/vehiculos/photo-griss.png'),
      id: 0,
      datos: [
        { titulo: 'Motor', imagen: require('@/assets/vehiculos/motor.png'), tipo: 1 },
        { titulo: 'Suspension', imagen: require('@/assets/vehiculos/suspension.png'), tipo: 2 },
        { titulo: 'Transmisión', imagen: require('@/assets/vehiculos/trasnmisiones.png'), tipo: 3 },
        { titulo: 'Sistema Frenos', imagen: require('@/assets/vehiculos/frenos-black.png'), tipo: 4 },
        { titulo: 'Peso Capacidad ', imagen: require('@/assets/vehiculos/peso-black.png'), tipo: 5 },
        { titulo: 'Equipamiento', imagen: require('@/assets/vehiculos/equipamiento-black.png'), tipo: 6 },
        { titulo: 'Dimensiones', imagen: require('@/assets/vehiculos/dimensiones-black.png'), tipo: 7 }
      ]
    }
  },
  mounted () {
    this.getData()
  },
  methods: {
    async getData () {
      this.id = this.$route.params.id
      this.datosVehiculo = JSON.parse(localStorage.getItem('vehiculo'))
    },
    async getRouter (item) {
      this.$router.push(`/vehiculo/tecnologia/detalles/${this.id}/${item.tipo}`)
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
