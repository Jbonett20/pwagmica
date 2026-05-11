<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <v-app class="custom-background">
    <v-main>
      <v-container fluid fill-height>
        <v-row justify="center" align="center" class="login-row">
          <v-col cols="12" sm="8" md="4">
            <v-card class="login-card">
              <div class="logo-container">
                <img
                  src="../../assets/PMW-40.png"
                  alt="Logo"
                  class="logo-image"
                />
              </div>
              <v-card-text>
                <v-form @submit.prevent="ingreso">
                  <v-text-field
                    class="custom-label-color"
                    label="Usuario"
                    type="input"
                    prepend-icon="mdi-account"
                    autocomplete="off"
                    v-model="email"
                    :class="{ 'v-label--active': email }"
                    @focus="enableEditing"
                    @blur="disableEditing"
                  ></v-text-field>
                  <v-text-field
                    class="custom-label-color"
                    v-model="password"
                    label="Contraseña"
                    :type="showPassword ? 'text' : 'password'"
                    :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    @click:append="showPassword = !showPassword"
                    prepend-icon="mdi-lock"
                    autocomplete="off"
                    @focus="enableEditing"
                    @blur="disableEditing"
                  ></v-text-field>
                  <div>
                    <v-btn type="submit" block color="bgPrimary"
                      >Ingresar</v-btn
                    >
                  </div>
                </v-form>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import LoginService from '@/services/Login'
import { mapMutations, mapActions } from 'vuex'
import axios from '@/utils/axios'
export default {
  data () {
    return {
      email: '',
      password: '',
      showPassword: false,
      isReadOnly: false
    }
  },
  methods: {
    ...mapMutations('usuario', ['login']),
    ...mapActions('calendario', ['datosCalendario']),
    ...mapActions('usuario', ['getPerfil']),
    async ingreso () {
      try {
        /* const loginService = new LoginService(
          this.email.trim(),
          this.password.trim()
        ) */
        const loginService = new LoginService(axios)
        loginService.setCorreoElectronico(this.email.trim())
        loginService.setContrasena(this.password.trim())
        const response = await loginService.login()
        response.login = true
        localStorage.setItem('token', response.token)
        await this.getPerfil()
        await this.datosCalendario()
        this.$router.push('/')
      } catch (error) {
        this.$swal({
          text: JSON.parse(error.message).message || 'Usuario o contraseña incorrecta',
          icon: 'error'
        })
      }
    },
    enableEditing () {
      this.isReadOnly = false
    },
    disableEditing () {
      this.isReadOnly = true
    },
    async getToken () {
      try {
        if (!this.$route.query.token) return
        localStorage.setItem('token', this.$route.query.token)
        await this.getPerfil()
        await this.datosCalendario()
        this.$router.push('/')
      } catch (error) {
        localStorage.clear()
        console.log(error, 'otros')
        this.$swal({
          text: 'Usuario o contraseña incorrecta',
          icon: 'error'
        })
        // console.log(JSON.parse(error.message).error)
      }
    }
  },
  mounted () {
    this.getToken()
  }
}
</script>

<style scoped>
.custom-background {
  background: url("@/assets/intro-36.png") no-repeat center center fixed;
  background-size: cover;
}
.login-container {
  background-image: url("../../assets/intro-36.png");
  background-size: cover;
  background-position: center;
  height: 100vh;
}

.login-row {
  height: 100%;
}
.v-sheet.v-card:not(.v-sheet--outlined) {
  box-shadow: unset !important;
}
.login-card {
  background-color: transparent;
  padding: 24px;
}
.logo-image {
  max-width: 100%;
  height: auto;
}
.text-field {
  border-radius: 8px; /* Borde redondeado */
  border: 1px solid rgb(16, 15, 15); /* Borde sólido con color gris */
  padding: 8px; /* Espacio interno */
  color: rgb(255 255 255)
}
.theme--light.v-icon {
  color: rgb(255 255 255);
}

.custom-label-color >>> .v-label,
.custom-label-color >>> input,
.custom-label-color >>> .v-icon {
  color: #ffffff !important; /* Cambia "red" al color deseado */
}

.custom-label-color >>> input {
  padding: 8px 10px;
}

.custom-label-color >>> input:-webkit-autofill {
  background-color: transparent !important; /* Cambia transparent por el color de fondo deseado */
}
.custom-label-color .v-text-field__slot input:-webkit-autofill {
  background-color: transparent !important; /* Cambia transparent por el color de fondo deseado */
}

.custom-label-color >>> input {
  appearance: none;
  background-color: transparent;
}

.v-application .primary--text {
  color: #b7862d !important;
  caret-color: #b7862d !important;
}

.custom-label-color >>> .v-input__slot:before {
  border-color: rgba(255, 255, 255, 0.42) !important;
}
</style>@/services/Login
