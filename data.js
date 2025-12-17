const resources = [
  {
    id: 'react-official',
    title: 'React: Официальная документация',
    url: 'https://react.dev/learn',
    category: 'frontend',
    level: 'beginner',
    format: 'article',
    duration: '6-10 ч',
    tags: ['React', 'Hooks', 'Компоненты'],
    note: 'Старт с современным React и хуками.'
  },
  {
    id: 'frontend-tools',
    title: 'Современный JavaScript и tooling',
    url: 'https://exploringjs.com/impatient-js/',
    category: 'frontend',
    level: 'intermediate',
    format: 'book',
    duration: '12+ ч',
    tags: ['ES2023', 'Модули', 'Tooling'],
    note: 'Свежий обзор современного синтаксиса JS.'
  },
  {
    id: 'vite-spa',
    title: 'Vite + React SPA стартовый шаблон',
    url: 'https://vitejs.dev/guide/',
    category: 'frontend',
    level: 'beginner',
    format: 'article',
    duration: '1-2 ч',
    tags: ['Vite', 'Сборка', 'SPA'],
    note: 'Быстрый запуск клиента для портфолио.'
  },
  {
    id: 'rtl-jest',
    title: 'Тестирование компонентов: RTL + Jest',
    url: 'https://testing-library.com/docs/react-testing-library/intro/',
    category: 'frontend',
    level: 'intermediate',
    format: 'article',
    duration: '2-3 ч',
    tags: ['Тесты', 'Jest', 'RTL'],
    note: 'Пишем тесты для UI и проверяем сценарии.'
  },
  {
    id: 'node-handbook',
    title: 'Node.js Handbook',
    url: 'https://nodejs.dev/en/learn/',
    category: 'backend',
    level: 'beginner',
    format: 'article',
    duration: '6-8 ч',
    tags: ['Node.js', 'Модули', 'Async'],
    note: 'Основы платформы и работа с асинхронностью.'
  },
  {
    id: 'express-guide',
    title: 'Express: построение REST API',
    url: 'https://expressjs.com/en/guide/routing.html',
    category: 'backend',
    level: 'intermediate',
    format: 'article',
    duration: '2-3 ч',
    tags: ['Express', 'REST', 'Middleware'],
    note: 'Роутинг, middleware, обработка ошибок.'
  },
  {
    id: 'prisma-basics',
    title: 'Prisma + PostgreSQL',
    url: 'https://www.prisma.io/docs/getting-started',
    category: 'backend',
    level: 'intermediate',
    format: 'article',
    duration: '3-4 ч',
    tags: ['База данных', 'ORM', 'PostgreSQL'],
    note: 'Схема данных, миграции, CRUD.'
  },
  {
    id: 'jwt-auth',
    title: 'JWT аутентификация в Node.js',
    url: 'https://www.freecodecamp.org/news/how-to-sign-and-validate-json-web-tokens/',
    category: 'backend',
    level: 'intermediate',
    format: 'article',
    duration: '1-2 ч',
    tags: ['JWT', 'Безопасность', 'Auth'],
    note: 'Выдача токенов, refresh-flow, защита маршрутов.'
  },
  {
    id: 'node-testing',
    title: 'Интеграционные тесты с Jest + Supertest',
    url: 'https://blog.logrocket.com/testing-node-js-express-api-with-jest-and-supertest/',
    category: 'backend',
    level: 'advanced',
    format: 'article',
    duration: '2-3 ч',
    tags: ['Тесты', 'Express', 'Supertest'],
    note: 'Тестируем API эндпойнты и статусы.'
  },
  {
    id: 'frontend-deploy',
    title: 'Деплой фронтенда на Vercel',
    url: 'https://vercel.com/docs/deployments/overview',
    category: 'frontend',
    level: 'beginner',
    format: 'article',
    duration: '1 ч',
    tags: ['Deploy', 'Vercel', 'CI/CD'],
    note: 'Как выкатить SPA за минуты.'
  },
  {
    id: 'backend-deploy',
    title: 'Docker + Render: выкатываем API',
    url: 'https://render.com/docs/deploy-node-express-app',
    category: 'backend',
    level: 'intermediate',
    format: 'article',
    duration: '1-2 ч',
    tags: ['Docker', 'Deploy', 'Render'],
    note: 'Упаковка API и деплой на бесплатный tier.'
  }
];

