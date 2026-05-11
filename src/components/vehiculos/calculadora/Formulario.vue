<template>
  <v-sheet class="mx-auto" width="300">
    <v-form ref="form">
      <v-text-field
        v-model="valor_total_formatted"
        :rules="[v => !!v || 'Valor requerido']"
        label="Valor total"
        required
        @input="onValorTotalInput"
      ></v-text-field>
      <v-text-field
        v-model="cuota_inicial_formatted"
        :rules="[v => !!v || 'Valor requerido']"
        label="Cuota inicial"
        required
        @input="onCuotaInicialInput"
      ></v-text-field>
      <v-text-field
        v-model="datosCalculadora.tasa_nominal_mensual"
        :rules="[v => !!v || 'Valor requerido']"
        label="Tasa mensual"
        required
      ></v-text-field>
      <v-autocomplete
        :items="meses"
        :menu-props="{ maxHeight: '200px' }"
        :rules="[v => !!v || 'Valor requerido']"
        required
        v-model="datosCalculadora.plazo"
        item-text="name"
        item-value="value"
        label="Plazo"
        class="mx-auto"
        density="comfortable"
        prepend-inner-icon="mdi-piggy-bank"
        style="max-width: 350px;"
        variant="outlined"
        item-props
      ></v-autocomplete>
      <div class="d-flex flex-column">
        <v-btn
          class="mt-4"
          color="bgPrimary"
          :loading="loading"
          block
          @click="getCalcular"
        >
            Calcular
        </v-btn>

        <v-btn
          class="mt-4"
          color="grey"
          block
          @click="reset"
          :loading="loading"
        >
          Limpiar Form
        </v-btn>
      </div>
    </v-form>
    </v-sheet>
</template>

<script>
import axios from '@/utils/axios'
import Vehiculo from '@/services/Vehiculo'

export default {
  name: 'FormularioCalculadora',
  data () {
    return {
      valor_total_formatted: '',
      cuota_inicial_formatted: '',
      loading: false,
      datosCalculadora: {
        tasa_nominal_mensual: 17.03,
        tipo_pago: 'Mensual'
      },
      meses: Array.from({ length: 108 }, (_, i) => {
        const numero = i + 1
        return {
          name: `${numero} ${numero === 1 ? 'MES' : 'MESES'}`,
          value: numero
        }
      })
    }
  },
  methods: {
    formatNumber (value) {
      // Eliminar todo excepto números
      const numericValue = value.replace(/[^\d]/g, '')
      // Agregar separadores de miles
      return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    },
    onValorTotalInput (value) {
      this.valor_total_formatted = this.formatNumber(value)
      // Guardar el valor numérico sin formato
      this.datosCalculadora.valor_total = parseFloat(value.replace(/[^\d]/g, ''))
    },
    onCuotaInicialInput (value) {
      this.cuota_inicial_formatted = this.formatNumber(value)
      // Guardar el valor numérico sin formato
      this.datosCalculadora.cuota_inicial = parseFloat(value.replace(/[^\d]/g, ''))
    },
    async getCalcular () {
      const result = await this.$refs.form.validate()
      if (!result) return
      this.loading = true
      this.datosCalculadora.tipo_pago = 'Mensual'
      const ObjVehiculo = new Vehiculo(axios)
      const { data } = await ObjVehiculo.getCalculadora(this.datosCalculadora)
      console.log(data, 'data')
      this.$emit('dato-amortizacion', data.amortizacion)
      // Emitir datos del resumen
      const resumen = {
        tasa_anual: data.tasa_anual,
        tasa_mensual: data.tasa_mensual,
        monto_prestamo: data.monto_prestamo,
        numero_cuotas: data.numero_cuotas,
        valor_cuota: data.valor_cuota
      }
      this.$emit('datos-resumen', resumen)
      this.loading = false
    },
    async reset () {
      this.loading = true
      this.$refs.form.reset()
      this.valor_total_formatted = ''
      this.cuota_inicial_formatted = ''
      this.datosCalculadora.valor_total = 0
      this.datosCalculadora.cuota_inicial = 0
      this.$emit('dato-amortizacion', [])
      this.$emit('datos-resumen', {})
      this.loading = false
    }
  }
}
</script>
