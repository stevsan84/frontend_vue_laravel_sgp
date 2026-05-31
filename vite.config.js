import { fileURLToPath, URL } from 'node:url';

import { PrimeVueResolver } from '@primevue/auto-import-resolver'; 
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite';

// https://vite.dev/config/
export default defineConfig({
  optimizeDeps: {
    //noDiscovery: true,
    include: ['dayjs']
  },
  plugins: [
    vue(),
    Components({
      resolvers: [PrimeVueResolver()]
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  /*server: {
    allowedHosts: true
  }*/
   /*server: {
    allowedHosts: [
      "orbicularly-nonexpanded-shella.ngrok-free.dev"
    ],
  }*/
 /*server: {
    allowedHosts: true,   // ⭐ permite el dominio de ngrok
    hmr: {
      host: "orbicularly-nonexpanded-shella.ngrok-free.dev", // ⭐ usa tu dominio ngrok
      protocol: "wss",
      //port: 443,
      clientPort: 443  // ⭐ Este es el correcto
    }
  }*/
})