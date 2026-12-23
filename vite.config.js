import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Диск Z: не присылает события об изменении файлов — без опроса dev-сервер отдаёт старые модули
  server: { watch: { usePolling: true, interval: 300 } },
})
