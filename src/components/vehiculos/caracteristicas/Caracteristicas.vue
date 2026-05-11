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
        {{ datosVehiculo?.nombre ? datosVehiculo?.nombre.toUpperCase() : '' }}
      </div>
    </v-card-text>

    <v-container fluid>
      <v-list lines="two">
        <v-divider></v-divider>

        <!-- Potencia -->
        <v-list-item>
          <v-img
            :src="motor"
            max-width="32"
            max-height="32"
            class="mr-3"
            contain
          />
          <v-list-item-content class="text-left">
            <v-list-item-subtitle>Potencia (hp @rpm)</v-list-item-subtitle>
            <v-list-item-title class="text-h6 font-weight-bold">
              {{ datosVehiculo?.caracteristica?.potenciahprpm }}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-divider></v-divider>

        <!-- Torque -->
        <v-list-item>
          <v-img
            :src="motor"
            max-width="32"
            max-height="32"
            class="mr-3"
            contain
          />
          <v-list-item-content class="text-left">
            <v-list-item-subtitle>Torque (kg-m @ rpm)</v-list-item-subtitle>
            <v-list-item-title class="text-h6 font-weight-bold">
              {{ datosVehiculo?.caracteristica?.torquekgmrpm }}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-divider></v-divider>

        <!-- Peso Bruto -->
        <v-list-item>
          <v-img
            :src="peso"
            max-width="32"
            max-height="32"
            class="mr-3"
            contain
          />
          <v-list-item-content class="text-left">
            <v-list-item-subtitle>Peso Bruto Vehicular (kg)</v-list-item-subtitle>
            <v-list-item-title class="text-h6 font-weight-bold">
              {{ datosVehiculo?.caracteristica?.pesobruto ? Number(datosVehiculo?.caracteristica?.pesobruto).toLocaleString() : '' }}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-divider></v-divider>

        <!-- Carga -->
        <v-list-item>
          <v-img
            :src="peso"
            max-width="32"
            max-height="32"
            class="mr-3"
            contain
          />
          <v-list-item-content class="text-left">
            <v-list-item-subtitle>Capacidad de carga (kg)</v-list-item-subtitle>
            <v-list-item-title class="text-h6 font-weight-bold">
              {{ datosVehiculo?.caracteristica?.carga ? Number(datosVehiculo?.caracteristica?.carga).toLocaleString() : '' }}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-item>
          <v-img
            :src="dimensiones"
            max-width="32"
            max-height="32"
            class="mr-3"
            contain
          />
          <v-list-item-content class="text-left">
            <v-list-item-subtitle>Largo carrozable</v-list-item-subtitle>
            <v-list-item-title class="text-h6 font-weight-bold">
              {{ datosVehiculo?.caracteristica?.largocarrozable ? Number(datosVehiculo?.caracteristica?.largocarrozable).toLocaleString() : '' }}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-divider></v-divider>
      </v-list>

    </v-container>
  </v-card>
</template>

<script>
export default {
  name: 'CaracteristicaVehiculo',
  data () {
    return {
      loading: false,
      datosVehiculo: {},
      imageSrc: require('@/assets/vehiculos/photo-griss.png'),
      url: 'https://gmicaintelligence.com/backend_php_pwa_gmica/uploads/vehiculos/',
      motor: require('@/assets/vehiculos/motor.png'),
      peso: require('@/assets/vehiculos/peso-black.png'),
      dimensiones: require('@/assets/vehiculos/dimensiones-black.png')
    }
  },
  mounted () {
    this.getData()
  },
  methods: {
    async getData () {
      this.datosVehiculo = JSON.parse(localStorage.getItem('vehiculo'))
      console.log(this.datosVehiculo, 'this.datosVehiculo')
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
