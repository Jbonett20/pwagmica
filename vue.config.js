const { defineConfig } = require('@vue/cli-service')
require('dotenv').config()
module.exports = defineConfig({
  transpileDependencies: ['vuetify'],
  pwa: {
    name: 'GI',
    themeColor: '#0fa7bf',
    msTileColor: '#000000',
    appleMobileWebAppCapable: 'yes',
    appleMobileWebAppStatusBarStyle: 'black',
    icons: [
      {
        src: 'img/icons/pwa/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png'
      },
      {
        src: 'img/icons/pwa/icon-256x256.png',
        sizes: '256x256',
        type: 'image/png'
      },
      {
        src: 'img/icons/pwa/icon-384x384.png',
        sizes: '384x384',
        type: 'image/png'
      },
      {
        src: 'img/icons/pwa/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png'
      }
    ],
    iconPaths: {
      favicon32: 'favicon.ico',
      favicon16: 'favicon.ico',
      appleTouchIcon: 'favicon.ico',
      maskIcon: 'favicon.ico',
      msTileImage: 'favicon.ico'
    },
    workboxPluginMode: 'GenerateSW',
    workboxOptions: {
      skipWaiting: true,
      clientsClaim: true
    }
  }
})
