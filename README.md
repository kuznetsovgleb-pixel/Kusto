# MKS Kusto Logistics — Личный кабинет (прототип)

Готовый проект на Vite + React + Tailwind.

## Локальный запуск
```bash
npm install
npm run dev
# открой http://localhost:5173
```

## Сборка продакшн
```bash
npm run build
npm run preview
```

## Деплой на Vercel (без Git)
1. Зайди на https://vercel.com и создай проект.
2. В разделе *Add New... → Project* выбери **Import** → **Drag & Drop** и перетащи всю папку `mks-kusto-portal`.
3. Framework: **Vite**, команда сборки: `npm run build`, Output: `dist` (вернётся автоматически).
4. Нажми Deploy — через минуту ты получишь публичный URL.

Альтернатива: залей в GitHub и подключи репозиторий к Vercel.
