# Kris Store Catalog

Production-ready каталог женской одежды с админ-панелью OWNER, импортом из Instagram, PostgreSQL, Prisma, NextAuth и Vercel-ready настройкой.

## Стек

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- PostgreSQL
- Prisma ORM + SQL migrations
- NextAuth credentials login
- Vercel deployment ready

## Возможности

- Главная страница с hero, новыми поступлениями, популярными товарами, преимуществами и отзывами.
- Каталог Pinterest style с фильтрами по размеру, бренду, цене, категории, состоянию и наличию.
- Мгновенный поиск по названию, бренду, описанию и числовым замерам.
- Карточка товара с галереей, увеличением фото, ценой, размером, брендом, состоянием, датой добавления и замерами.
- Статусы `AVAILABLE`, `RESERVED`, `SOLD`.
- Проданные товары скрыты из каталога по умолчанию и отображаются полупрозрачными при включенном фильтре.
- OWNER admin: создание, редактирование, удаление, смена статуса, статистика.
- Регистрация отключена полностью. Вход только по email и паролю владельца.
- Импорт из Instagram: ссылка на пост + автоматический разбор подписи, фото, цены, размера, бренда, замеров, категории и состояния.
- Автоматическая генерация slug, SEO title, description и keywords.

## Быстрый запуск

1. Установите зависимости:

```bash
npm install
```

2. Создайте `.env` на основе `.env.example`:

```bash
cp .env.example .env
```

3. Укажите PostgreSQL:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/kris_store_catalog?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="long-random-secret"
OWNER_EMAIL="owner@example.com"
OWNER_PASSWORD="strong-owner-password"
INSTAGRAM_ACCESS_TOKEN=""
```

4. Примените миграции и наполните демо-товарами:

```bash
npm run prisma:migrate
npm run db:seed
```

5. Запустите dev server:

```bash
npm run dev
```

Сайт: `http://localhost:3000`

Админка: `http://localhost:3000/admin`

## Instagram импорт

Страница: `/admin/import`.

Если `INSTAGRAM_ACCESS_TOKEN` задан, система пробует получить данные через Instagram oEmbed. Если токена нет, пост закрыт или API не вернул подпись, владелец может вставить подпись поста вручную. Парсер извлечет:

- размер `XS S M L XL XXL`
- замеры: грудь, талия, бедра, длина, рукав
- бренд
- цену
- категорию
- состояние
- красивое описание
- SEO-поля

После анализа открывается форма подтверждения. Владелец нажимает `Сохранить`, и товар появляется в каталоге.

## Production build

```bash
npm run build
npm run start
```

## Vercel deployment

1. Создайте PostgreSQL базу, например Vercel Postgres, Neon или Supabase.
2. Добавьте переменные окружения в Vercel Project Settings:
   - `DATABASE_URL`
   - `NEXTAUTH_URL` с production URL
   - `NEXTAUTH_SECRET`
   - `OWNER_EMAIL`
   - `OWNER_PASSWORD`
   - `INSTAGRAM_ACCESS_TOKEN`, если используете Instagram API
3. В Build Command оставьте:

```bash
npm run build
```

4. После первого деплоя выполните миграции:

```bash
npm run prisma:deploy
npm run db:seed
```

Для Vercel удобно запускать эти команды локально с production `DATABASE_URL` или через CI/CD job.

## Netlify deployment

Проект также готов к Netlify. В репозитории есть `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "22"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

Шаги:

1. Загрузите проект в GitHub/GitLab/Bitbucket.
2. В Netlify нажмите `Add new site` -> `Import an existing project`.
3. Выберите репозиторий.
4. Проверьте build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Добавьте Environment variables:
   - `DATABASE_URL`
   - `NEXTAUTH_URL`, например `https://your-site.netlify.app`
   - `NEXTAUTH_SECRET`
   - `OWNER_EMAIL`
   - `OWNER_PASSWORD`
   - `INSTAGRAM_ACCESS_TOKEN`, опционально
6. Подключите внешний PostgreSQL: Neon, Supabase, Railway, Render или другой managed Postgres.
7. После первого деплоя примените миграции к production базе:

```bash
npm run prisma:deploy
npm run db:seed
```

Важно: Netlify не предоставляет PostgreSQL внутри проекта. База должна быть внешней, а `DATABASE_URL` должен указывать на нее.

## Структура

```text
src/app/(site)        публичный сайт
src/app/admin        логин и OWNER admin
src/app/api          API auth/products/import/stats
src/components       UI компоненты витрины и админки
src/lib              Prisma, auth, SEO, validation, import parser
prisma/schema.prisma Prisma schema
prisma/migrations    SQL migrations
prisma/seed.ts       OWNER + демо-товары
```
