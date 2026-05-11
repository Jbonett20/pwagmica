<template>
    <v-card
      class="mx-auto custom-card"
    >
      <v-container>
        <v-row dense>
          <v-col cols="12">
            <v-autocomplete
            :items="datosFiltros"
            :menu-props="{ maxHeight: '200px' }"
            :search-input.sync="search"
            item-text="nombre"
            item-value="nombre"
            placeholder="Buscar vehículo"
            append-inner-icon="mdi-microphone"
            class="mx-auto"
            density="comfortable"
            menu-icon=""
            prepend-inner-icon="mdi-magnify"
            style="max-width: 350px;"
            variant="outlined"
            color="bgPrimary"
            auto-select-first
            item-props
          ></v-autocomplete>

        </v-col>
          <v-col cols="12" v-for="item in datosFiltros" :key="item.vehiculoid">
            <v-card color="bgPrimary">
              <div class="d-flex flex-no-wrap justify-space-between">
                <div>
                  <v-card-title class="text-h5">
                    {{ item.modelo }}
                  </v-card-title>

                  <v-card-subtitle>{{ item.nombre }}</v-card-subtitle>

                  <v-card-actions>
                    <v-btn
                      class="ms-2"
                      size="small"
                      variant="outlined"
                      @click="verMas(item)"
                    >
                    VER MAS<v-icon>mdi-arrow-right</v-icon>
                    </v-btn>
                  </v-card-actions>
                </div>

                <v-avatar
                  class="ma-3"
                  rounded="0"
                  size="150"
                >
                  <v-img :src="item.imagen ? url + item.imagen : imageSrc" contain></v-img>
                </v-avatar>
              </div>
            </v-card>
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
      search: '',
      datos: [],
      datosFiltros: [],
      imageSrc: require('@/assets/vehiculos/photo-white.png'),
      url: 'https://gmicaintelligence.com/backend_php_pwa_gmica/uploads/vehiculos/'
    }
  },
  computed: {
    currentRouteName () {
      return this.$route.name
    }
  },
  watch: {
    currentRouteName: {
      immediate: true, // ejecuta también la primera vez que carga
      handler () {
        this.getData()
      }
    },
    search (ahora) {
      if (!ahora) {
        this.datosFiltros = this.datos
        return
      }

      const searchText = ahora.toLowerCase()

      // Buscar localmente
      this.datosFiltros = this.datos.filter(x =>
        x.nombre && x.nombre.toLowerCase().includes(searchText)
      )
      // buscamos en le servidor //TODO: solicitar a rafa el endpoint
      if (this.datosFiltros.length <= 0) {
        this.buscarVehiculoXNombre(ahora)
      }
    }
  },
  methods: {
    async getData () {
      const tipo = this.currentRouteName === 'Camiones' ? 1 : 2
      const ObjVehiculo = new Vehiculo(axios)
      const { datos, paginacion } = await ObjVehiculo.listar(tipo)
      this.datos = datos
      this.datosFiltros = datos
    },
    async buscarVehiculoXNombre (nombre) {
      try {
        const ObjVehiculo = new Vehiculo(axios)
        const { datos } = await ObjVehiculo.buscarPorNombre(nombre)
        this.datosFiltros = datos
      } catch (error) {
        console.error('Error buscando vehículo:', error)
        this.datosFiltros = []
      }
    },
    verMas (item) {
      localStorage.setItem('vehiculo', JSON.stringify(item))
      this.$router.push(`/vehiculo/${item.vehiculoid}`)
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

.autocomplete-dark {
  border: 1px solid#1e1e1e !important;
}
</style>
