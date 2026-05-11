<template>
  <v-row>
    <v-col cols="12" style="z-index: 0 !important;">

      <PDFViewer
      v-if="rutapdf"
      style="height: 100vh; width: 100vw;"
      :source="rutapdf"
      loading-text="Cargando"
      rendering-text="Cargando"
      @download="handleDownload"
     />
     <!-- <iframe :src="rutapdf" width="100%" height="600px"></iframe> -->
    </v-col>
  </v-row>

</template>

<script>
// OR THE FOLLOWING IMPORT FOR VUE 2
/* import VuePdfEmbed from 'vue-pdf-embed/dist/vue2-pdf-embed' */
import PDFViewer from 'pdf-viewer-vue/dist/vue2-pdf-viewer'

export default {
  name: 'detallePdf',
  components: {
    PDFViewer
    /*  VuePdfEmbed */
  },
  data () {
    return {
      isLoading: true,
      page: null,
      pageCount: 1,
      rutaurl: 'https://gmicaintelligence.com/entrenamiento/assets/Biblioteca/',
      showAllPages: true,
      rutapdf: '',
      nomreArchivo: ''
    }
  },
  mounted () {
    this.rutapdf = `${this.rutaurl}${this.$route.params.rutapdf}`
    // this.nomreArchivo = this.$route.params.nombre
  },
  methods: {
    handleDownload () {
      // Lógica para manejar la descarga del PDF
      console.log('Se ha solicitado la descarga del PDF')
    }

  }
}
</script>
<style scoped>
.pdf-viewer{
  height: 100vh;
  min-width:390px !important;
  z-index: 0 ;
}
.pdf-viewer__header{
  z-index: 0 !important;
}

</style>
