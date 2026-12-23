# РемСайт

Сайт команды: создание сайтов, поддержка и переезд старых сайтов на современный движок.

Стек: React + Vite + Tailwind CSS + Motion.

```bash
npm install
npm run dev      # локально
npm run build    # сборка в dist/ (base: /remsite/)
```

Тексты, команда и кейсы — в `src/data.js`. Демо-лендинги «было/стало» — в `demo/`, их скриншоты — в `public/cases/`.

Деплой: каждый пуш в `main` публикуется на GitHub Pages через `.github/workflows/deploy.yml`.
