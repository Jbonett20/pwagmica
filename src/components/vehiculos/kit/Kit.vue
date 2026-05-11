<template>
    <v-card class="mx-auto custom-card">
      <v-img
        class="text-white"
        height="250px"
        :src="datosVehiculo.imagen ? url2 + datosVehiculo.imagen : imageSrc"
        contain
      ></v-img>

      <v-card-text class="text-center">
        <div class="text-h5 font-weight-medium">
          {{ datosVehiculo?.nombre ? datosVehiculo?.nombre.toUpperCase() : '' }}
        </div>
      </v-card-text>

      <v-container fluid>
        <v-row dense>
          <v-col
            v-for="n in datosKits"
            :key="n.categoria"
            cols="3"
            class="text-center"
          >
            <v-sheet
              rounded="lg"
              :elevation="24"
              class="mx-auto d-flex flex-column align-center justify-center"
              color="#7b7b7b6e"
              height="96"
              @click="getRouter(n)"
            >
              <v-img
                :src="`${url}${n.urlimg}`"
                max-width="32"
                max-height="32"
                class="my-colored-img"
                contain
              ></v-img>
              <div class="text-center text-caption mt-1">
                {{ n.categoria }}
              </div>
            </v-sheet>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
</template>

<script>
import axios from '@/utils/axios'
import Vehiculo from '@/services/Vehiculo'
export default {
  name: 'VideosCursos',
  data () {
    return {
      loading: false,
      datosVehiculo: {},
      imageSrc: require('@/assets/vehiculos/photo-griss.png'),
      id: 0,
      datosKits: [],
      url: 'https://gmicaintelligence.com/backend_php_pwa_gmica',
      url2: 'https://gmicaintelligence.com/backend_php_pwa_gmica/uploads/vehiculos/'
    }
  },
  mounted () {
    this.getData()
  },
  methods: {
    async getData () {
      this.id = this.$route.params.id
      this.datosVehiculo = JSON.parse(localStorage.getItem('vehiculo'))
      const ObjVehiculo = new Vehiculo(axios)
      const { datos } = await ObjVehiculo.buscarKit()
      this.datosKits = datos
    },
    async getRouter (item) {
      this.$router.push({ name: 'Kit Detalles', params: { id: this.id }, query: { tipo: item.ruta } })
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
