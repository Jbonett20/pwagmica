<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" md="6" v-if="datosVehiculoUno">
        <v-card outlined>
          <v-card-title class="text-h6">{{ datosVehiculoUno.nombre }}</v-card-title>
          <!-- <v-img :src="camion1.imagen" height="150px" class="mb-2" contain></v-img> -->
          <v-card-text>
            <p v-for="n in datosMostrar.datos" :key="n.value">
              <strong>{{ n.titulo }}:</strong> {{ formatearDato(datosVehiculoUno[datosMostrar?.tipo][n.value]) }}
            </p>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6" v-if="datosVehiculoDos">
        <v-card outlined>
          <v-card-title class="text-h6">{{ datosVehiculoDos.nombre }}</v-card-title>
          <!-- <v-img :src="camion2.imagen" height="150px" class="mb-2" contain></v-img> -->
          <v-card-text>
            <p v-for="n in datosMostrar.datos" :key="n.value">
              <strong>{{ n.titulo }}:</strong> {{ formatearDato(datosVehiculoDos[datosMostrar?.tipo][n.value]) }}
            </p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from '@/utils/axios'
import Vehiculo from '@/services/Vehiculo'
export default {
  data () {
    return {
      datosVehiculoUno: {},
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
            { titulo: 'Asistencia de frenado', value: 'asistencia_frenado' }
          ]
        },
        {
          tipo: 'peso_capacidad',
          titulo: 'Peso',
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
            { titulo: 'Voladizo anterior (mm)', value: 'voladizo_anterior' },
            { titulo: 'Voladizo posterior (mm)', value: 'voladizo_posterior' },
            { titulo: 'Largo carrozable (mm)', value: 'roh' },
            { titulo: 'Ancho Max. Llantas traseras (mm)', value: 'bastidor' },
            { titulo: 'Longitud Final Cabina a final del bastidor (mm)', value: 'frenoescape' }
          ]
        }
      ]
    }
  },
  props: {
    idVehiculoUno: {
      type: Number,
      required: true
    },
    datosVehiculoDos: {
      type: Object,
      required: false
    },
    tecnologia: {
      type: String,
      default: 'MOTOR',
      required: true
    }
  },
  computed: {
    datosMostrar () {
      /* eslint-disable */
      return this.datosGenerales.find(x => x.titulo.toUpperCase() == this.tecnologia)
    }
  },
  created () {
    this.getData()
  },
  methods: {
    async getData () {
      const ObjVehiculo = new Vehiculo(axios)
      this.datosVehiculoUno = await ObjVehiculo.buscar(this.idVehiculoUno)
      this.datosVehiculoUno['peso_capacidad'].pesoChasis = this.datosVehiculoUno['chasis'].sistemafrenos
      this.datosVehiculoDos['peso_capacidad'].pesoChasis = this.datosVehiculoDos['chasis'].sistemafrenos
      
      this.datosVehiculoUno['equipamiento'].amortiguadores = this.datosVehiculoUno['chasis'].amortiguadores
      this.datosVehiculoDos['equipamiento'].amortiguadores = this.datosVehiculoDos['chasis'].amortiguadores
      
      this.datosVehiculoUno['dimension'].bastidor = this.datosVehiculoUno['chasis'].bastidor
      this.datosVehiculoDos['dimension'].bastidor = this.datosVehiculoDos['chasis'].bastidor

      this.datosVehiculoUno['dimension'].frenoescape = this.datosVehiculoUno['chasis'].frenoescape
      this.datosVehiculoDos['dimension'].frenoescape = this.datosVehiculoDos['chasis'].frenoescape

      console.log(this.datosVehiculoUno, 'datosVehiculo Uno')
      console.log(this.datosVehiculoDos,'DOS')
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
p {
  margin: 4px 0;
}
</style>
