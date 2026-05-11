<template>
  <v-sheet
    class="mx-auto"
    elevation="8"
    max-width="800"
  >
    <v-card-title class="text-h7 font-weight-bold">
      Vehículo a comparar
    </v-card-title>
    <v-slide-group
      v-model="selectVehiculo"
      show-arrows
      center-active
    >
      <v-slide-item
        v-for="n in vehiculos"
        :key="n.vehiculoid"
        :value="n"
        v-slot="{ active, toggle }"
      >
      <v-card
        :class="{ 'bg-success': active }"
        color="grey lighten-4"
        class="ma-4 d-flex flex-column align-center justify-start pa-2"
        height="240"
        width="160"
        @click="toggle"
      >
        <v-img
          :src="n.imagen ? url + n.imagen : imageSrc"
          height="100"
          contain
          class="mb-2"
        ></v-img>

        <!-- Información -->
        <div class="text-center text-caption">
          <div><strong>{{ n.nombre }}</strong></div>
          <div>Familia: <strong>{{ n.familia }}</strong></div>
          <div>Modelo: <strong>{{ n.modelo }}</strong></div>
          <!-- <div>Norma: <strong>{{ n.normaemision }}</strong></div> -->
        </div>

        <v-scale-transition>
          <v-icon
            v-if="active"
            color="green"
            size="32"
            class="mt-2"
          >
            mdi-check-circle
          </v-icon>
        </v-scale-transition>
      </v-card>

      </v-slide-item>
    </v-slide-group>
  </v-sheet>
</template>

<script>
import axios from '@/utils/axios'
import Vehiculo from '@/services/Vehiculo'
export default {
  name: 'ListarVehiculos',
  data () {
    return {
      vehiculos: [],
      imageSrc: require('@/assets/vehiculos/photo-griss.png'),
      url: 'https://gmicaintelligence.com/backend_php_pwa_gmica/uploads/vehiculos/',
      selectVehiculo: null,
      datosVehiculoDos: {}
    }
  },
  watch: {
    selectVehiculo (newVal) {
      if (newVal) {
        this.buscarVehiculoDos(newVal)
      }
    }
  },
  props: {
    idVehiculo: {
      type: Number,
      required: true
    },
    tipo: {
      type: Number,
      required: true
    }
  },
  mounted () {
    this.getData()
  },
  methods: {
    async getData () {
      const ObjVehiculo = new Vehiculo(axios)
      const { datos } = await ObjVehiculo.listar(this.tipo)
      this.vehiculos = datos.filter(x => x.vehiculoid !== this.idVehiculo)
      // this.vehiculos = datos
    },
    async buscarVehiculoDos (item) {
      const ObjVehiculo = new Vehiculo(axios)
      this.datosVehiculoDos = await ObjVehiculo.buscar(item.vehiculoid)
      this.$emit('datosVehiculoDos', this.datosVehiculoDos)
    }
  }
}
</script>
