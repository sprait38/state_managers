# State Managers

Учебное SPA-приложение на React + TypeScript + Redux Toolkit, демонстрирующее работу с глобальным состоянием: обычными слайсами, асинхронными thunk-ами и RTK Query.

## Стек

- React 19 + TypeScript
- Redux Toolkit и React Redux
- RTK Query для загрузки данных
- Vite — сборка и dev-сервер
- Vitest + React Testing Library — тесты
- ESLint + Prettier — линт и форматирование

## Возможности

- **Counter** (`src/features/counter`) — счётчик: инкремент/декремент, прибавление числа, асинхронное прибавление (`create.asyncThunk`), прибавление только если текущее значение нечётное (thunk вручную).
- **Quotes** (`src/features/quotes`) — загрузка цитат с dummyjson.com через RTK Query с выбором количества цитат.
- **Theme** (`src/features/theme`) — управление темой: светлая, тёмная и пользовательская; выбор цвета фона (color picker и готовые пресеты), цвет текста и акцентный цвет ссылок.

## Быстрый старт

Требуется Node.js 18+ (рекомендуется 20+).

```sh
cd my-app
npm install
npm run dev
```

Приложение откроется в браузере по адресу из вывода Vite (по умолчанию `http://localhost:5173`).

## Скрипты

| Команда                | Описание                                     |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Запуск dev-сервера (он же `npm start`)       |
| `npm run build`        | Проверка типов и production-сборка в `dist/` |
| `npm run preview`      | Локальный просмотр production-сборки         |
| `npm test`             | Запуск тестов Vitest                         |
| `npm run lint`         | Проверка кода ESLint                         |
| `npm run lint:fix`     | Автоисправление замечаний ESLint             |
| `npm run format`       | Форматирование Prettier                      |
| `npm run format:check` | Проверка форматирования без изменений        |
| `npm run type-check`   | Проверка типов TypeScript                    |

## Структура проекта

```
src/
├── app/
│   ├── store.ts          # Конфигурация store, типы RootState/AppDispatch/AppThunk
│   ├── hooks.ts          # Типизированные useAppDispatch и useAppSelector
│   └── createAppSlice.ts # buildCreateSlice с поддержкой async thunk
├── features/
│   ├── counter/          # Слайс, компонент, API-заглушка и тесты счётчика
│   ├── quotes/           # RTK Query API и компонент цитат
│   └── theme/            # Слайс темы, панель управления темой и тесты
├── utils/
│   └── test-utils.tsx    # renderWithProviders для тестов
├── App.tsx               # Корневой компонент
├── main.tsx              # Точка входа
└── setupTests.ts         # Настройка тестов (jest-dom, мок сети)
```

## Архитектура состояния

- Слайсы подключаются к store через `combineSlices` в `src/app/store.ts`.
- Для доступа к состоянию используются типизированные хуки из `src/app/hooks.ts` (`useAppDispatch`, `useAppSelector`) — обычные хуки `react-redux` в коде приложения запрещены правилом ESLint.
- Селекторы и экшены объявляются внутри слайсов и экспортируются из них.
- `createAppSlice` добавляет в `createSlice` поддержку `create.asyncThunk` (используется в `counterSlice`).
- RTK Query API (`quotesApiSlice`) подключает свой reducer и middleware; запросы к внешнему API в тестах замоканы, поэтому тесты не зависят от сети.

## Тестирование

```sh
npm test
```

- `src/features/counter/counterSlice.test.ts` — редьюсеры счётчика.
- `src/features/theme/themeSlice.test.ts` — переключение тем и пользовательские цвета.
- `src/App.test.tsx` — интеграционные тесты UI счётчика.
