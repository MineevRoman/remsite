import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Сайт живёт на GitHub Pages по адресу /remsite/; локально — в корне
export default defineConfig(({ command }) => ({
  base: command === 'build' ? (process.env.BASE_PATH ?? '/remsite/') : '/',
  plugins: [react(), tailwindcss()],
  // Диск Z: не присылает события об изменении файлов — без опроса dev-сервер отдаёт старые модули
  server: { watch: { usePolling: true, interval: 300 } },
}))
