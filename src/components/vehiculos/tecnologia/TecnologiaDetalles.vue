<template>
  <v-card class="mx-auto custom-card">
    <v-card-text class="text-center">
       <v-card-text class="text-center">
      <div class="text-h5 font-weight-medium">
        {{ datosMostrar?.titulo.toUpperCase() }}
      </div>
    <v-img
      class="text-white"
      height="100px"
      :src="datosMostrar?.imagen"
      contain
    ></v-img>

   </v-card-text>
      <div class="text-h5 font-weight-medium">
        {{ nameVehiculo?.toUpperCase() }}
      </div>
    </v-card-text>

    <v-container fluid>
        <v-list lines="two">
          <div v-for="item in datosMostrar.datos" :key="item.value">
            <v-divider></v-divider>
            <v-list-item-content class="text-center">
                <v-list-item-subtitle>{{ item.titulo }}</v-list-item-subtitle>
                <v-list-item-title class="text-h6 font-weight-bold">
                  {{ formatearDato(datosVehiculo[item.value]) }}
                </v-list-item-title>
            </v-list-item-content>
            <v-divider></v-divider>
          </div>
        </v-list>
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
      idVehiculo: '',
      tipo: '',
      datosVehiculo: {},
      datosMostrar: {
        titulo: ''
      },
      nameVehiculo: '',
      datosGenerales: [
        {
          tipo: 'motor',
          titulo: 'Motor',
          valor: 1,
          imagen: require('@/assets/vehiculos/motor-azul.png'),
          datos: [
            // { titulo: 'Marca / Código', value: 'marca' },
            { titulo: 'Motor', value: 'tipo' },
            { titulo: 'Alternador', value: 'ubicacion' },
            { titulo: 'Desplazamiento (cc) Cilindraje', value: 'desplazamiento' },
            { titulo: 'Nro. De Cilindros', value: 'cilindros' },
            { titulo: 'Potencia (hp@rpm)', value: 'potenciahprpm' },
            { titulo: 'Torque (kg@rpm)', value: 'torquekgmrpm' },
            // { titulo: 'Alimentación', value: 'alimentacion' },
            { titulo: 'Sistema Inyección', value: 'inyeccion' },
            { titulo: 'Nivel Emisiones', value: 'emisiones' }
            // { titulo: 'Combustible', value: 'combustible' }
          ]
        },
        {
          tipo: 'chasis',
          titulo: 'Suspension',
          valor: 2,
          imagen: require('@/assets/vehiculos/suspension.png'),
          datos: [
            { titulo: 'Tipo Suspension Delantera', value: 'suspension' },
            { titulo: 'Tipo Suspension Trasera', value: 'estabilidad' },
            { titulo: 'Medidas LLantas', value: 'llanta' },
            { titulo: 'Rin', value: 'direccion' }
            // { titulo: 'Limitador de velocidad ajustable', value: 'amortiguadores' },
            // { titulo: 'Ancho Max. Llantas traseras (mm)', value: 'bastidor' },
            // { titulo: 'Peso del chasis', value: 'sistemafrenos' },
            // { titulo: 'Longitud Final Cabina a final del bastidor (mm)', value: 'frenoescape' }
          ]
        },
        {
          tipo: 'transmision',
          titulo: 'Transmisión',
          valor: 3,
          imagen: require('@/assets/vehiculos/trasnmisiones-azul.png'),
          datos: [
            { titulo: 'Marca / Código', value: 'marca' },
            { titulo: 'Tipo', value: 'tipo' },
            { titulo: 'Tracción', value: 'traccion' },
            { titulo: 'Números de cambios', value: 'velocidades' },
            // { titulo: 'Relación 1ª', value: 'relacionprimera' },
            { titulo: 'Relaciones ( Min - Max )', value: 'relacionsexta' },
            { titulo: 'Relación Final Eje', value: 'relacionfinaleje' }
          ]
        },
        {
          tipo: 'sistema_freno',
          titulo: 'Sistema Frenos',
          valor: 4,
          imagen: require('@/assets/vehiculos/frenos-black.png'),
          datos: [
            { titulo: 'Sistema de frenos', value: 'sistemafrenos' },
            { titulo: 'Delantera', value: 'delantera' },
            { titulo: 'Trasera', value: 'trasera' },
            { titulo: 'Asistencia de frenado', value: 'asistenciafrenado' }
          ]
        },
        {
          tipo: 'peso_capacidad',
          titulo: 'Peso capacidad',
          valor: 5,
          imagen: require('@/assets/vehiculos/peso-azul.png'),
          datos: [
            { titulo: 'Peso bruto vehicular', value: 'pesobruto' },
            { titulo: 'Peso vació o chasis', value: 'pesoChasis' },

            { titulo: 'Capacidad de carga', value: 'carga' },
            { titulo: 'Capacidad suspension delantera (kg)', value: 'ejetrasero' },
            { titulo: 'Capacidad suspension trasera (kg)', value: 'urealitros' },
            { titulo: 'Capacidad tanque combustible (L)', value: 'combustiblelitros' },
            { titulo: 'Capacidad tanque urea (l)', value: 'ejedelantero' }
          ]
        },
        {
          tipo: 'equipamiento',
          titulo: 'Equipamiento',
          valor: 6,
          imagen: require('@/assets/vehiculos/equipamiento-azul.png'),
          datos: [
            // { titulo: 'Arranque Pendiente', value: 'arranquependiente' },
            { titulo: 'Barra estabilizadora Delantera', value: 'barradelantera' },
            { titulo: 'Barra estabilizadora Trasera', value: 'barratrasera' },
            { titulo: 'Capacidad Max carga eje delantero (kg)', value: 'direccionajustable' },
            { titulo: 'Capacidad Max carga eje trasero (kg)', value: 'limitadorvelocidad' },
            { titulo: 'Limitador de velocidad ajustable', value: 'amortiguadores' }
            // { titulo: 'USB', value: 'usb' },
            // { titulo: 'Pantalla', value: 'pantalla' },
            // { titulo: 'Frenos Power Assist', value: 'frenospowerassist' }
          ]
        },
        {
          tipo: 'dimension',
          titulo: 'Dimensiones',
          valor: 7,
          imagen: require('@/assets/vehiculos/dimensiones-azul.png'),
          datos: [
            { titulo: 'Ancho total (mm)', value: 'wb' },
            { titulo: 'Longitud cabina (mm)', value: 'foh' },
            { titulo: 'Altura total (mm)', value: 'ol' },
            { titulo: 'Largo total (mm)', value: 'cw' },
            { titulo: 'Distancia entre ejes (mm)', value: 'bw' },
            { titulo: 'Voladizo anterior (mm)', value: 'voladizoanterior' },
            { titulo: 'Voladizo posterior (mm)', value: 'voladizo_posterior' },
            { titulo: 'Largo carrozable (mm)', value: 'roh' },
            { titulo: 'Ancho Max. Llantas traseras (mm)', value: 'bastidor' },
            { titulo: 'Longitud Final Cabina a final del bastidor (mm)', value: 'frenoescape' }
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
      this.tipo = this.$route.params.tipo
      /* eslint-disable */
      this.datosMostrar = this.datosGenerales.find(x => x.valor == this.tipo)
      const ObjVehiculo = new Vehiculo(axios)
      const result = await ObjVehiculo.buscar(this.idVehiculo)
      this.datosVehiculo = result[this.datosMostrar.tipo]
      this.nameVehiculo = result.nombre
      if(this.tipo == 5) {
        this.datosVehiculo.pesoChasis = result['chasis'].sistemafrenos
      }
      if(this.tipo == 6) {
        this.datosVehiculo.amortiguadores = result['chasis'].amortiguadores
      }
      if(this.tipo == 7) {
        this.datosVehiculo.bastidor = result['chasis'].bastidor
        this.datosVehiculo.frenoescape = result['chasis'].frenoescape
      }
      
    },
    formatearDato(valor) {
      if (typeof valor === 'number') {
        return valor.toLocaleString();
      }

      // Si es string numérico, lo intenta convertir
      if (!isNaN(valor) && valor !== null && valor !== '') {
        return Number(valor).toLocaleString();
      }

      // Si no es número, lo retorna tal cual
      return valor;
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
