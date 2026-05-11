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
            rounded="xl"
            class="mx-auto d-flex flex-column align-center justify-center"
            color="#7b7b7b6e"
            height="96"
            @click="getRouter(n)"
          >
            <v-img
              :src="n.imagen"
              max-width="32"
              max-height="32"
              contain
            ></v-img>
            <div
              class="text-center mt-1"
              :style="{
                wordBreak: 'break-word',
                whiteSpace: 'normal',
                width: '100%',
                fontSize: '10px'
              }"
            >
              {{ n.titulo }}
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
      imageSrc: require('@/assets/vehiculos/photo-griss.png'),
      url: 'https://gmicaintelligence.com/backend_php_pwa_gmica/uploads/vehiculos/',
      datosVehiculo: {},
      datos: [
        { titulo: '360', imagen: require('@/assets/vehiculos/360.png'), router: '360' },
        { titulo: 'Características', imagen: require('@/assets/vehiculos/description.png'), router: 'vehiculo/caracteristicas' },
        { titulo: 'Calculadora', imagen: require('@/assets/vehiculos/calculadora.png'), router: 'vehiculo/calculadora' },
        { titulo: 'Especificaciones', imagen: require('@/assets/vehiculos/interactive.png'), router: 'vehiculo/tecnologia' },
        { titulo: 'Kits', imagen: require('@/assets/vehiculos/kit-black.png'), router: 'vehiculo/kits' },
        { titulo: 'Comparar', imagen: require('@/assets/vehiculos/comparar-black.png'), router: 'vehiculo/comparar' }
      ],
      id: 0
    }
  },
  mounted () {
    this.getData()
  },
  methods: {
    async getData () {
      this.id = this.$route.params.id
      const ObjVehiculo = new Vehiculo(axios)
      this.datosVehiculo = await ObjVehiculo.buscar(this.id)
    },
    async getRouter (item) {
      if (['360'].includes(item.titulo)) {
        if (this.datosVehiculo?.linkpabellon) {
          window.open(this.datosVehiculo.linkpabellon, '_blank')
        } else {
          this.$swal({
            title: 'Información incompleta',
            text: 'El vehículo no tiene enlace disponible.',
            icon: 'error',
            confirmButtonText: 'Aceptar'
          })
        }
      } else {
        this.$router.push(`/${item.router}/${this.id}`)
      }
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
