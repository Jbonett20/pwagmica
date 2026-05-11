<template>
  <v-sheet class="mx-auto" max-width="600">
    <v-slide-group
      v-model="tipoTecnologia"
      show-arrows
      center-active
    >
      <v-slide-item
        v-for="n in arrayModelo"
        :key="n"
        :value="n"
        v-slot="{ active, toggle }"
      >
        <v-btn
          class="ma-2"
          rounded
          :color="active ? '#0fa7bf' : undefined"
          @click="toggle"
        >
          {{ n }}
        </v-btn>
      </v-slide-item>
    </v-slide-group>
  </v-sheet>
</template>

<script>
export default {
  data: () => ({
    tipoTecnologia: 'MOTOR',
    arrayModelo: [
      'MOTOR',
      'SUSPENSION',
      'TRANSMISIÓN',
      'SISTEMA FRENOS',
      'PESO',
      'EQUIPAMIENTO',
      'DIMENSIONES'
    ]
  }),
  watch: {
    tipoTecnologia (newVal) {
      this.$emit('tipoTecnologia', newVal)
    }
  },
  mounted () {
    this.$emit('tipoTecnologia', this.tipoTecnologia)
  }
}
</script>
