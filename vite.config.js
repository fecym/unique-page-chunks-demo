import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import {uniquePageChunks} from 'vite-plugin-unique-page-chunks';
import { analyzer } from "vite-bundle-analyzer";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
   analyzer(),
    uniquePageChunks({
      viewsDir: 'src/views',
      chunkPrefix: 'page-',
      include: ['index.vue'],
      // pluginPriority: false
    })
  ],
  build: {
    rollupOptions: {
      output: {
        // manualChunks: {
        //   vue: ['vue'],
        //   'vue-router': ['vue-router'],
        // },
        manualChunks: (id) => {
          if (id.includes('node_modules/vue-router')) {
            return 'vue-router'
          }
          if (id.includes('node_modules/vue/') || 
              id === 'vue' || 
              /[\\/]node_modules[\\/]vue[\\/]/.test(id)) {
            return 'vue'
          }
        },
        // chunkFileNames: '[name]-[hash].js'
        // manualChunks: {
        //   "page-pagea": ["./src/views/PageA/index.vue", "./src/views/PageA/components/Footer.vue", "./src/views/PageA/components/Header.vue"],
        //   "page-pageb": ["./src/views/PageB/index.vue", "./src/views/PageB/components/Footer.vue", "./src/views/PageB/components/Header.vue", "./src/views/PageB/composables/useLog.js"],
        //   "page-pagec": ["./src/views/PageC/index.vue", "./src/views/PageC/components/Footer.vue", "./src/views/PageC/components/Header.vue"]
        // }
      }
    }
  }
})
