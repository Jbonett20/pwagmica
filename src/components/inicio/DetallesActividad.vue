<template>
  <v-row>
    <v-card class="sombra-tarjeta ancho-completo" >
      <div class="titulo-curso">
        <h2 class="uppercase-text" style="color: #0fa7bf;">CURSO {{ datos.type }}</h2>
        <h3 style="color: #0fa7bf;">{{ datos.course.toUpperCase() }}</h3>
      </div>
    </v-card>
    <v-col cols="12">
      <v-alert
        v-if="datos.tipo === 'Evaluacion'"
        color="red"
        dark
        dense
        icon="mdi-school"
        prominent
      >
        ESTA ACTIVIDAD ES DE TIPO EVALUACIÓN Y DEBE SER REALIZADA DESDE UN COMPUTADOR.
      </v-alert>
      <template v-if="datos.tipo !== 'Evaluacion'">
        <v-card
          v-if="datos.adjunto !== ''"
          text=""
          class="my-2 mb-4 d-flex flex-column sombra-tarjeta"
          style="
            display: flex;
            justify-content: center;
            margin: 10px;
            padding: 10px;
          "
        >
          <v-card-title class="color-texto mb-0 ml-0 pl-2 pb-0 texto-capitalizado">
            {{ datos.activity }}
          </v-card-title>
          <v-row>
            <v-col cols="12">
              <p style="margin: 1rem;"> {{ datos.instrucciones}}</p>
              <v-img
                class="align-end text-white"
                src="@/assets/pdf.png"
                max-height="100"
                contain
                @click="descargarArchivo(datos.adjunto)"
                style="cursor: pointer"
              ></v-img>
            </v-col>
            <v-col cols="12">
              <v-btn
                block
                class="bgPrimary texto-btn-ver"
                @click="descargarArchivo(datos.adjunto)"
              >
                VER <v-icon>mdi-arrow-right</v-icon>
              </v-btn>
            </v-col>
          </v-row>
        </v-card>
        <v-card
          v-if="datos.link_video !== ''"
          text=""
          class="my-2 mb-4 d-flex flex-column sombra-tarjeta"
          style="
            display: flex;
            justify-content: center;
            margin: 10px;
            padding: 10px;
          "
        >
          <v-card-title class="color-texto mb-0 ml-0 pl-2 pb-0 texto-capitalizado">
            {{ datos.activity }}
          </v-card-title>
          <v-row
            class="video-container"
            style="margin: 0; padding: 0"
          >
            <v-col cols="12">
              <p style="margin: 1rem;"> {{ datos.instrucciones}}</p>
              <iframe
                :src="getYouTubeEmbedUrl(datos.link_video)"
                width="100%"
                height="200"
                frameborder="0"
                allowfullscreen
              ></iframe>
            </v-col>
          </v-row>
        </v-card>

        <v-alert
          v-if="datos.adjuntos === 1"
          color="red"
          dark
          dense
          icon="mdi-school"
          prominent
        >
          ESTA ACTIVIDAD REQUIERE ADJUNTAR ARCHIVO Y DEBE SER REALIZADA EN UN COMPUTADOR
        </v-alert>
      </template>
    </v-col>
  </v-row>
</template>

<script>
import axios from '@/utils/axios'
import Actividades from '@/services/Actividades'

export default {
  name: 'detalleActividad',

  data () {
    return {
      loading: false,
      datos: [],
      id: '',
      rutaurl: 'https://gmicaintelligence.com/entrenamiento/assets/Biblioteca/'
    }
  },

  mounted () {
    this.getData()
  },

  methods: {
    async getData () {
      this.id = this.$route.query.actividadId
      this.activitySchedule = this.$route.query.activityScheduleId
      const activity = new Actividades(axios)
      const { data } = await activity.actividadesid(this.id, this.activitySchedule)
      this.datos = data[0]
    },
    descargarArchivo (pdfUrl, nombre) {
      const enlaceDescarga = document.createElement('a')
      enlaceDescarga.href = pdfUrl
      enlaceDescarga.target = '_blank'
      enlaceDescarga.download = nombre
      enlaceDescarga.click()
    },
    getYouTubeEmbedUrl (url) {
      const videoId = url.split('/').pop().split('?')[0]
      return `https://www.youtube.com/embed/${videoId}`
    }
  }
}
</script>

<style scoped>
.text-white {
  color: #ffffff;
}
.btn-bg-color {
  background-color: #be1616 !important;
}
.video-container {
  max-width: 100%;
  margin: 0 auto;
}
.sombra-tarjeta {
  box-shadow: 0px 3px 1px -2px rgb(15, 167, 191),
    0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12) !important;
  margin: 10px;
  padding: 20px;
}
.ancho-completo {
  width: 100%;
}
.titulo-curso {
  text-align: center;
  margin-bottom: 10px;
}
</style>
