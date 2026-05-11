<template>
  <v-sheet border rounded>
    <!-- Información del préstamo -->
    <v-card v-if="datosResumen && Object.keys(datosResumen).length > 0" class="ma-4" elevation="2">
      <v-card-title class="text-h6 text-center bg-primary text-white">
        Resumen del Préstamo
      </v-card-title>
      <v-card-text>
        <v-row dense>
          <v-col cols="12" sm="6">
            <v-list-item class="px-0">
              <v-list-item-content>
                <v-list-item-title class="font-weight-medium">Valor del crédito</v-list-item-title>
                <v-list-item-subtitle class="text-h6 text-success">
                  $ {{ formatNumber(datosResumen.monto_prestamo) }}
                </v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-col>
          <v-col cols="12" sm="6">
            <v-list-item class="px-0">
              <v-list-item-content>
                <v-list-item-title class="font-weight-medium">Valor de la Cuota</v-list-item-title>
                <v-list-item-subtitle class="text-h6 text-error">
                  $ {{ formatNumber(datosResumen.valor_cuota) }}
                </v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-col>
          <v-col cols="12" sm="6">
            <v-list-item class="px-0">
              <v-list-item-content>
                <v-list-item-title class="font-weight-medium">Número de Periodos</v-list-item-title>
                <v-list-item-subtitle class="text-h6">
                  {{ datosResumen.numero_cuotas }} periodos
                </v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-col>
          <v-col cols="12" sm="6">
            <v-list-item class="px-0">
              <v-list-item-content>
                <v-list-item-title class="font-weight-medium">Tasa Nominal Mensual</v-list-item-title>
                <v-list-item-subtitle class="text-h6">
                  {{ datosResumen.tasa_mensual }}%
                </v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-col>
          <v-col cols="12">
            <v-list-item class="px-0">
              <v-list-item-content>
                <v-list-item-title class="font-weight-medium">Tasa Efectiva Anual</v-list-item-title>
                <v-list-item-subtitle class="text-h6">
                  {{ datosResumen.tasa_anual }}%
                </v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Tabla de amortización -->
    <v-data-table :headers="headers" :items="datos" :loading="loading" v-if="datos.length > 0">

          <template slot="item.numero_cuota" slot-scope="{ value }">
            <v-chip
              size="x-small"
            >{{ value }}</v-chip>
          </template>
          <template slot="item.monto_inicial" slot-scope="{ item }">
            <div class="text-medium-emphasis">
              <span>{{ item.monto_inicial }}</span>
            </div>
          </template>
          <template slot="item.interes" slot-scope="{ value }">
            <div class="text-medium-emphasis">
              <!-- <span>$ {{ formatNumber(value) }}</span> -->
              <span>{{ value }}</span>
            </div>
          </template>
          <template slot="item.cuota" slot-scope="{ value }">
            <div class="text-medium-emphasis">
              <span>{{ value }}</span>
            </div>
          </template>
          <template slot="item.capital" slot-scope="{ value }">
            <div class="text-medium-emphasis">
              <!-- <span>$ {{ formatNumber(value) }}</span> -->
              <span>{{ value }}</span>
            </div>
          </template>
          <template slot="item.saldoTotal" slot-scope="{ item }">
            <div class="text-medium-emphasis">
              <!-- <span>$ {{ formatNumber(Number(item.saldo_final) < 999 ? 0 : Number(item.saldo_final)) }}</span> -->
              <span>{{ item.saldoTotal }}</span>
            </div>
          </template>
        </v-data-table>
      </v-sheet>
</template>

<script>
export default {
  name: 'TablaAmortizacion',
  data () {
    return {
      loading: false,
      datosVehiculo: {},
      headers: [
        { text: '#Cuota', value: 'numero_cuota', sortable: false },
        { text: 'Monto Inicial', value: 'monto_inicial', sortable: false },
        { text: 'Interes', value: 'interes', sortable: false },
        { text: 'Cuota', value: 'cuota', sortable: false },
        { text: 'Capital', value: 'capital', sortable: false },
        { text: 'Saldo', value: 'saldoTotal', sortable: false }
      ]
    }
  },
  props: {
    datos: {
      type: Array,
      required: false
    },
    datosResumen: {
      type: Object,
      required: false,
      default: () => ({})
    }
  },
  methods: {
    formatNumber (number) {
      if (number == null) return ''
      return new Intl.NumberFormat('es-CO').format(number)
    }
  }
}
</script>
