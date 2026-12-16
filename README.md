# ANTARESS KIDS-2

Сайт детского сада на казахском и русском языках. Next.js, TypeScript, Tailwind CSS, Framer Motion, статический экспорт.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build      # готовый сайт в папке out
```

## Что и где менять

| Что | Где |
| --- | --- |
| Телефон, WhatsApp, Instagram, меню питания, карта 2GIS | `src/config/site.ts` |
| Документы и адрес внешнего хранилища | `src/config/documents.ts` |
| Фото и видео галереи | `src/config/gallery.ts` |
| Тексты | `src/i18n/kk.ts`, `src/i18n/ru.ts` |

Пока значение равно `null` или список пуст, кнопка на сайте не показывается.

### Свои фотографии и видео

1. Положите файл в `public/images/gallery`, `rooms`, `activities`, `kindergarten` или `public/videos`. Для фото подойдёт WebP или JPG шириной 1200–1600 px.
2. Добавьте запись в `src/config/gallery.ts` без поля `stock`. Кнопка категории появится сама.
3. Удалите записи со `stock: true`. Когда их не останется, исчезнет и подпись про иллюстративные снимки.

Фотографии первого экрана и раздела «О нас» указаны в `src/components/sections/Hero.tsx` и `About.tsx`.

### Карта

Когда подтвердите город и точку, заполните `map.embedUrl` (адрес `src` из виджета 2GIS) и `map.routeUrl` (ссылка на маршрут) в `src/config/site.ts`. До этого вместо карты показан рисунок без метки.

## Публикация на GitHub Pages

1. Загрузите проект в репозиторий, ветка `main`.
2. В настройках репозитория: Settings → Pages → Source → **GitHub Actions**.
3. Каждый push запускает `.github/workflows/deploy.yml`.

Путь к сайту workflow определяет сам. Если подключаете собственный домен в Settings → Pages, после этого запустите workflow ещё раз (Actions → Deploy to GitHub Pages → Run workflow), чтобы пути пересобрались под домен.

Авторы фотографий и иллюстраций перечислены в `public/credits.txt`.
