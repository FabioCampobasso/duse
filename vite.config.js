import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  if (!env.VITE_BASE_PATH) {
    throw new Error('VITE_BASE_PATH è obbligatorio nel file .env')
  }

  return {
    plugins: [react()],
    base: `/${env.VITE_BASE_PATH}/`, // Fixed template literal syntax
    build: {
      outDir: env.VITE_BASE_PATH
    },
    server: {
      watch: {
        usePolling: true,
        interval: 1000,
      },
      hmr: {
        timeout: 5000,
        overlay: true,
      },
      proxy: {
        '/api': {
          target: 'https://app.cinematch.it',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, '/api')
        }
      }
    }
  }
})