## 🛠️ Технологічний стек

- **Фреймворк**: [Next.js 15+](https://nextjs.org/) (App Router)
- **База даних**: [Firebase Firestore](https://firebase.google.com/docs/firestore)
- **Отримання даних**: [SWR](https://swr.vercel.app/) (Кешування та ревалідація)
- **Управління станом**: [Zustand](https://docs.pmnd.rs/zustand/)
- **Стилізація**: [Tailwind CSS v4](https://tailwindcss.com/) (З власною Slate & Silver палітрою)
- **Валідація**: [Zod](https://zod.dev/) & [React Hook Form](https://react-hook-form.com/)

## 📂 Структура проекту

- `src/app/`: Сторінки (Home, Post Detail) та макети.
- `src/components/`: Основні UI компоненти (Список постів, Форми, Коментарі).
- `src/hooks/`: Кастомні хуки для логіки та SWR.
- `src/lib/`: Ініціалізація Firebase та допоміжні функції для запитів.
- `src/schemas/`: Схеми валідації даних (Zod).
- `src/store/`: Глобальний стан UI (Zustand).
- `src/styles/`: Глобальні стилі та конфігурація тем.
- `src/types/`: TypeScript інтерфейси.

## 🧱 Основні компоненти

1.  **PostList**: Динамічна сітка постів з функцією миттєвого пошуку.
2.  **CreatePostForm**: Модальне вікно для створення нових історій з вбудованою валідацією.
3.  **CommentsSection**: Система обговорення в реальному часі, інтегрована в сторінку поста.
4.  **Hero Section**: Мінімалістичний заголовок, що задає тон всьому ресурсу.

## 🚀 Інструкція із запуску

### 1. Підготовка середовища
Переконайтеся, що у вас встановлено Node.js (версія 18+).

### 2. Встановлення залежностей
```bash
npm install
```

### 3. Налаштування Firebase
Створіть файл `.env.local` у корені проекту та додайте свої ключі:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=ваш_ключ
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=ваш_домен
NEXT_PUBLIC_FIREBASE_PROJECT_ID=ваш_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=ваш_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=ваш_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=ваш_app_id
```

### 4. Запуск у режимі розробки
```bash
npm run dev
```
Відкрийте [http://localhost:3000](http://localhost:3000) у браузері.

## 🎨 Дизайн-концепція (Minimalist Slate)


