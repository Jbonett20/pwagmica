
// import moment from 'moment'
import moment from 'moment-timezone'
export default {
  methods: {
    viewDay ({ date }) {
      this.focus = date
      this.type = 'day'
    },
    getEventColor (event) {
      return event.color || 'grey'
    },
    setToday () {
      this.focus = ''
    },
    prev () {
      this.$refs.calendar.prev()
    },
    next () {
      this.$refs.calendar.next()
    },
    showEvent ({ nativeEvent, event }) {
      const open = () => {
        this.selectedEvent = event
        this.selectedElement = nativeEvent.target
      }
      if (this.selectedOpen) {
        this.selectedOpen = false
        requestAnimationFrame(() => requestAnimationFrame(() => open()))
      } else {
        open()
        this.selectedElement.title = `Actividad: ${event.name} - Desde: ${event.start} Hasta: ${event.end}`
        this.verificarActividad(event)
      }

      nativeEvent.stopPropagation()
      console.log('this.selectedEvent', this.selectedEvent)
      this.selectedEvent = null
      console.log('this.selectedEvent', this.selectedEvent)
    },
    horaLocal (fechaColombia) {
      if (!fechaColombia) return null // Manejo de valores nulos o vacíos
      // Definir la zona horaria de Colombia (GMT-5)
      const fechaUTC = moment.tz(fechaColombia, 'America/Bogota')
      // Obtener la zona horaria del usuario
      const zonaHorariaUsuario = Intl.DateTimeFormat().resolvedOptions().timeZone
      // Convertir la fecha a la zona horaria del usuario y formatearla
      return fechaUTC.tz(zonaHorariaUsuario).format('YYYY-MM-DD HH:mm:ss')
    },
    updateRange () {
      const data = JSON.parse(localStorage.getItem('eventos')) || {}
      if (
        Array.isArray(data.actividadListarData?.data) &&
        Array.isArray(data.actividadCursosData?.data)
      ) {
        const eventosGuardados = [
          ...data.actividadListarData.data,
          ...data.actividadCursosData.data
        ]
        eventosGuardados.sort((a, b) => {
          const nameA = a.activity_id !== 0 ? 'Actividad' : 'Curso'
          const nameB = b.activity_id !== 0 ? 'Actividad' : 'Curso'

          if (nameA === 'Curso' && nameB !== 'Curso') {
            return -1
          } else if (nameA !== 'Curso' && nameB === 'Curso') {
            return 1
          }
          return 0
        })
        const events = eventosGuardados.map((el, index) => {
          const second = new Date(el.hasta)
          const horaLocalStart = this.horaLocal(el.hasta)
          const horaLocalEnd = this.horaLocal(el.hasta)
          return {
            // name: el.activity_id !== 0 ? `${el.activity}` : `${el.type} - ${el.course} - ${moment(el.hasta).format('hh:mm:ss A')}`,
            name: el.activity_id !== 0 ? `${el.activity}` : `${el.type} - ${el.course}`,
            start: horaLocalStart,
            end: horaLocalStart,
            color: el?.color || 'grey',
            id: el.activity_id,
            activity_id: el.activity_schedule_id,
            shedule: el.schedule_id,
            finalizado: el.finalizado,
            asistencia: el.asistencia,
            type: el.type,
            link: el.link_aula_virtual,
            startPLataforma: el.hasta,
            endPLataforma: el.hasta
          }
        })
        console.log(events)
        this.$set(this, 'events', events)
      } else {
        console.error('Datos no son los esperados:', data)
      }
    },
    verificarActividad (event) {
      // eslint-disable-next-line no-unreachable
      if (event.id === 0 && event.type === 'VCT') {
        this.validarAccesoCursoVct(event)
        return
      }

      if (event.id === 0 && event.type !== 'VCT') {
        this.$router.push({
          name: 'Curso',
          params: {
            cursoId: event.shedule
          }
        })
        return true
      }
      const now = new Date()
      const actividadVencida = new Date(event.end) < now
      const actividadRespondida = event.respondio === 'SI'

      if (actividadVencida) {
        this.Notification('La actividad ya venció.', 'info')
      } else if (actividadRespondida) {
        this.Notification('Ya has respondido a esta actividad.', 'info')
      } else {
        this.$router.push({
          name: 'Actividades',
          params: {
            actividadId: event.id,
            activityScheduleId: event.activity_id
          }
        })
      }
    },
    rnd (a, b) {
      return Math.floor((b - a + 1) * Math.random()) + a
    },
    Notification (text, icon) {
      this.$swal({
        text,
        icon,
        confirmButtonText: 'OK',
        confirmButtonColor: '#ccc'
      })
    },
    async validarAccesoCursoVct (event) {
      if (event.type !== 'VCT') {
        return true
      }

      if (event.finalizado === 1) {
        this.Notification('El curso ya finalizó. No se permite el acceso.', 'info')
        return false
      }

      const fechaInicial = new Date(event.end)
      const fechaActual = new Date()
      const fechaInicialSinZona = new Date(
        fechaInicial.getFullYear(),
        fechaInicial.getMonth(),
        fechaInicial.getDate(),
        fechaInicial.getHours(),
        fechaInicial.getMinutes(),
        fechaInicial.getSeconds()
      )

      const fechaActualSinZona = new Date(
        fechaActual.getFullYear(),
        fechaActual.getMonth(),
        fechaActual.getDate(),
        fechaActual.getHours(),
        fechaActual.getMinutes(),
        fechaActual.getSeconds()
      )
      const diferenciaEnMilisegundos = fechaInicialSinZona - fechaActualSinZona
      const diferenciaEnMinutos = diferenciaEnMilisegundos / 60000
      if (diferenciaEnMinutos <= -15 && event.asistencia !== 2) {
        this.Notification('El curso ya comenzó, el acceso ya no está permitido. Le recordamos que el acceso al curso es máximo 15 minutos después de la hora de inicio.', 'info')
        return false
      } else if (diferenciaEnMinutos > 15 && event.asistencia !== 2) {
        this.Notification('Usted puede acceder al curso faltando 15 minutos.', 'info')
        return false
      }
      this.$router.push({
        name: 'Curso',
        params: {
          cursoId: event.shedule
        }
      })
    }

  }
}
