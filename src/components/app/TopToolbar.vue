<template>
  <div>
    <v-navigation-drawer
      app
      fixed
      v-model="showMenu"

    >
    <v-list dense>
        <!-- Ítems normales (sin children) -->
        <div v-for="item in menuItems" :key="item.label">
        <v-list-item
          v-if="!item.children"
          :to="item.route"
          tag="a"
          exact
        >
          <v-list-item-action>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>{{ item.label }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <!-- Ítems con submenús -->
        <v-list-group
          v-else
          :prepend-icon="item.icon"
          no-action
        >
          <template #activator>
            <v-list-item-content>
              <v-list-item-title>{{ item.label }}</v-list-item-title>
            </v-list-item-content>
          </template>

          <v-list-item
            v-for="child in item.children"
            :key="child.label"
            :to="child.route"
            tag="a"
            exact
          >
            <v-list-item-action>
              <v-icon>{{ child.icon }}</v-icon>
            </v-list-item-action>
            <v-list-item-content>
              <v-list-item-title>{{ child.label }}</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-group>
        </div>
      </v-list>

    </v-navigation-drawer>

    <v-app-bar
      app
      fixed
      dark
      :style="headerColor"
    >
      <v-app-bar-nav-icon @click.stop="toggleMenu"></v-app-bar-nav-icon>

      <v-toolbar-title>{{ currentRouteName }}</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-toolbar-title class="texto-capitalizado text-subtitle-2" v-if="currentRouteName != 'Archivos'"> {{ datosPerfil.nombre_completo }}</v-toolbar-title>
      <v-toolbar-title @click="Retroceder">
        <v-icon>mdi-arrow-left-thick</v-icon>
      </v-toolbar-title>

    </v-app-bar>

  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  data () {
    return {
      showMenu: false,
      currentRouteName: null,
      menuItems: [
        { label: 'Inicio', icon: 'mdi-home', route: '/' },
        { label: 'Biblioteca', icon: 'mdi-library', route: '/biblioteca' },
        { label: 'Foro', icon: 'mdi-chat', route: '/foro' },
        { label: 'Mis videos', icon: 'mdi-movie-open-play', route: '/videws' },
        { label: 'Actividades', icon: 'mdi-book', route: '/totalActividades' },
        { label: 'Circulares', icon: 'mdi-longitude', route: '/circular' },
        {
          label: 'Vehículos',
          icon: 'mdi-car',
          children: [
            { label: 'Camiones', icon: 'mdi-truck', route: '/vehiculo/camiones' },
            { label: 'Buses', icon: 'mdi-bus', route: '/vehiculo/bus' }
          ]
        },
        { label: 'Perfil', icon: 'mdi-account', route: '/perfil' },
        { label: 'Salir', icon: 'mdi-logout', route: '/salir' }

      ]
    }
  },
  computed: {
    ...mapState('usuario', ['datosPerfil']),
    headerColor () {
      return {
        background: this.$route.path.includes('vehiculo') ? 'linear-gradient(135deg, rgb(91 91 91 / 73%), #2ca7bf)' : '#0fa7bf'
      }
    }
    // flatMenuItems () {
    //   return this.menuItems.filter(item => !item.children)
    // },
    // groupMenuItems () {
    //   return this.menuItems.filter(item => item.children)
    // }
  },
  watch: {
    '$route' () {
      this.currentRouteName = this.$route.name
    }
  },
  created () {
    this.currentRouteName = this.$route.name
  },
  methods: {
    toggleMenu () {
      this.showMenu = !this.showMenu
      console.log(this.$options.name)
    },
    doNothing () {
      console.log(this.$router.name)
      console.log('enviamos la ruta')
    },
    async Retroceder () {
      this.$router.go(-1)
    }
  }
}
</script>
<style>
 .texto-capitalizado {
  text-transform: capitalize;
}
</style>
