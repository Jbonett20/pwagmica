<template>
  <div>
    <v-col cols="12">
      <!-- <v-select
        v-model="filtroCurso"
        :items="cursosDisponibles"
        item-text="name"
        item-value="value"
        label="Filtrar por curso"
        dense
        outlined
      ></v-select> -->
      <v-autocomplete
        v-model="filtroCurso"
        item-text="name"
        item-value="value"
        label="Filtrar por curso"
        :items="cursosDisponibles"
        dense
        outlined
      ></v-autocomplete>
    </v-col>
    <div class="sombra-tarjeta">
      <div v-if="filteredData.length > 0">
        <div v-for="actividad in filteredData" :key="actividad.activity_id" class="actividad-card">
          <h2 class="uppercase-text" style="color: #0fa7bf;">CURSO {{ actividad.type }}</h2>
          <h3 style="color: #0fa7bf;">{{ actividad.course.toUpperCase() }}</h3>
          <v-divider style="width: 100%;"></v-divider>
          <h3 style="color: black;">{{ actividad.activity.toUpperCase() }}</h3>
          <p style="color: #0a0a0a;">Tipo de actividad: {{ actividad.tipo }}</p>
          <p style="color: #111111;">Inicia: {{ actividad.desde }}</p>
          <p style="color: #070707;">Vence: {{ actividad.hasta }}</p>
          <p>
            <v-switch v-model="actividad.realizado" label="Actividad realizada"
                    @change="changeState(actividad.activity_schedule_id, actividad.realizado)" class="switch-right"></v-switch>
            <v-divider style="width: 100%;"></v-divider>
          </p>
          <div class="d-flex justify-content-between align-items-center">
        <v-btn
          style="color: #474849;"
          class="light-gray-button"
          @click="verDetalleActividad(actividad.activity_id, actividad.activity_schedule_id, actividad.hasta, actividad.respondido)"
        >
          Ir a la actividad
        </v-btn>
        <v-spacer />
        <P>Respondida  <v-icon
            dark
            right
            :color="actividad.respondio === 'SI' ? 'blue' : 'red'"
          >
          {{ actividad.respondio === 'SI' ? 'mdi-checkbox-marked-circle' : 'mdi-cancel' }}
          </v-icon> </P>
      </div>
        </div>
      </div>
      <div v-else>
        <div class="actividad-card">
          <p>No hay actividades para el curso seleccionado.</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import axios from '@/utils/axios'
import Actividades from '@/services/Actividades'

export default {
  name: 'TotalActividades',

  data () {
    return {
      loading: false,
      datos: [],
      id: '',
      filtroCurso: 'TODOS',
      cursosDisponibles: []
    }
  },

  mounted () {
    this.getData()
  },

  computed: {
    filteredData () {
      if (this.filtroCurso === 'TODOS') {
        // return this.datos
        return []
      } else {
        const filtered = this.datos.filter((actividad) => actividad.course === this.filtroCurso)
        return filtered
      }
    }
  },

  methods: {
    async changeState (activityScheduleId, value) {
      const newValue = (value) ? 1 : (value === false ? 0 : 1)
      const activity = new Actividades(axios)
      const { data } = await activity.check(activityScheduleId, newValue)
      getData()
    },

    async getData () {
      const activity = new Actividades(axios)
      const { data } = await activity.Listar()
      this.datos = data
      this.cursosDisponibles = data.map(obj => ({ name: obj.course.toUpperCase(), value: obj.course }))
    },

    async verDetalleActividad (activityId, activityScheduleId, hasta, respondio) {
      const now = new Date()
      const actividadVencida = new Date(hasta) < now
      const actividadRespondida = respondio === 'SI'

      if (actividadVencida) {
        this.Notification('La actividad ya venció.', 'info')
      } else if (actividadRespondida) {
        this.Notification('Ya has respondido a esta actividad.', 'info')
      } else {
        this.$router.push({
          name: 'Actividades',
          params: {
            actividadId: activityId,
            activityScheduleId
          }
        })
      }
    },

    async Notification (text, icon) {
      this.$swal({
        text,
        icon,
        confirmButtonText: 'OK',
        confirmButtonColor: '#898989'
      })
    }
  }
}
</script>

<style scoped>
.sombra-tarjeta {
  box-shadow: 0px 3px 1px -2px rgb(15, 167, 191),
    0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12) !important;
  border-radius: 15px;
  padding: 10px;
}

.actividad-card {
  border: 1px solid #ccc;
  padding: 10px;
  border-radius: 15px;
  margin-bottom: 10px;
  background-color: #ffffff;
}
</style>
