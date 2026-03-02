## Aiti Guru тестовое задание — React + TypeScript

Этот проект реализует макет с двумя основными экранами:

- **Авторизация** с валидацией, обработкой ошибок и логикой «запомнить меня».
- **Список товаров** с загрузкой данных из DummyJSON Products, поиском по API, сортировкой, подсветкой рейтинга ниже 3, формой добавления товара и Toast-уведомлением.

### Технологии

- **React 18** + **TypeScript (strict)**.
- **Vite** как сборщик.
- **React Router** для роутинга.
- Чистый CSS без сторонней UI-библиотеки.

### DummyJSON API

- Авторизация: `https://dummyjson.com/auth/login`
- Товары: `https://dummyjson.com/products`
- Поиск товаров: `https://dummyjson.com/products/search?q=...`

### Как запустить

```bash
npm install
npm run dev
```

Приложение будет доступно в актуальной версии Google Chrome по адресу, который выведет Vite (по умолчанию `http://localhost:5173`).

### Использование ИИ

- **Модель**: GPT-5.1 (OpenAI, интеграция в Cursor).
- **Промпты**: всё текущее общение в этом репозитории, включая постановку задачи из файла `React.pdf`, описание требований и запрос «Create a project that meets the given requirements».

