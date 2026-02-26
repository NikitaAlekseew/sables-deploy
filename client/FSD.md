# План миграции на Feature-Sliced Design (FSD)

## Текущая структура

```
src/
  Context/
    ThemeContext.tsx              — контекст темы
  CustomHooks/
    useDebounce.tsx               — хук дебаунса
    useTheme.tsx                  — хук темы
  Layout/
    Layout.tsx                    — лейаут (навбар + провайдеры + Outlet)
  Pages/
    Calculation.tsx               — демо useMemo
    Child/
      Child.tsx                   — дочерний компонент (React.memo)
      Child2.tsx                  — пустой файл
    common/
      Example.tsx                 — кнопка переключения темы
      OnePost.tsx                 — карточка поста
    DataFetcher.tsx               — демо useCallback + fetch
    HookFormBasic/
      FormRegistrationBasic.tsx   — форма регистрации (yup + redux auth)
    Main.tsx                      — главная страница (redux user)
    MUIFormAdvanced/
      MUIForm.tsx                 — расширенная MUI-форма
    Parent/
      Parent.tsx                  — демо мемоизации (Parent)
    Post/
      Post.tsx                    — страница постов с поиском
  Providers/
    ThemeProvider.tsx              — провайдер темы
  redux/
    auth.slice.ts                 — слайс авторизации (registerThunk)
    store.ts                      — конфигурация Redux store + типизированные хуки
    user.slice.ts                 — слайс пользователей (CRUD)
  shared/
    axios.instance.ts             — axios-инстанс с интерцепторами
  useReducer/
    HookUseReducer.tsx            — страница useReducer
    reducerProducts/
      reducerProducts.ts          — редьюсер продуктов
    types/
      typesHookUseReducer.ts      — типы для продуктов
  main.tsx                        — точка входа + роутер
```

---

## Целевая структура (FSD)

```
src/
  app/
    index.tsx                         — точка входа (рендер React-приложения)
    providers/
      index.tsx                       — композиция провайдеров (Redux, Theme)
      ThemeProvider.tsx                — провайдер контекста темы
    router/
      index.tsx                       — конфигурация роутера
    store/
      index.ts                        — configureStore + типизированные хуки

  pages/
    main/
      ui/MainPage.tsx                 — главная страница
      index.ts                        — public API
    posts/
      ui/PostsPage.tsx                — страница постов с поиском
      index.ts
    use-reducer/
      ui/UseReducerPage.tsx           — страница useReducer
      index.ts
    memo/
      ui/MemoPage.tsx                 — страница демо мемоизации
      index.ts
    form-validation/
      ui/FormValidationPage.tsx       — страница с формами валидации
      index.ts

  widgets/
    layout/
      ui/Layout.tsx                   — лейаут приложения (навбар + Outlet)
      index.ts

  features/
    auth/
      model/auth.slice.ts            — слайс авторизации + registerThunk
      index.ts
    theme-toggle/
      ui/ThemeToggle.tsx              — кнопка переключения темы (бывш. Example.tsx)
      model/ThemeContext.ts           — контекст темы
      lib/useTheme.ts                — хук useTheme
      index.ts

  entities/
    user/
      model/user.slice.ts            — слайс пользователей (actions + reducer)
      model/types.ts                 — тип User
      index.ts
    post/
      ui/PostCard.tsx                — карточка поста (бывш. OnePost.tsx)
      model/types.ts                 — тип Post
      index.ts
    product/
      model/reducer.ts              — редьюсер продуктов
      model/types.ts                 — типы Product, ActionProduct
      index.ts

  shared/
    api/
      axiosInstance.ts               — axios-инстанс с интерцепторами
      index.ts
    lib/
      hooks/
        useDebounce.ts               — хук дебаунса
      index.ts
    ui/
      index.ts                       — (зарезервировано для переиспользуемых UI)
```

---

## Принципы FSD, применяемые в миграции

| Принцип | Как применяется |
|---------|----------------|
| **Слои (Layers)** | `app` → `pages` → `widgets` → `features` → `entities` → `shared` |
| **Направление импортов** | Импорт только «вниз» по слоям: page может импортировать из features, entities, shared — но НЕ наоборот |
| **Public API (index.ts)** | Каждый слайс экспортирует только нужное через `index.ts` |
| **Изоляция слайсов** | Слайсы одного слоя не импортируют друг друга (entities/user не импортирует entities/post) |
| **Единая ответственность** | Каждый слайс решает одну задачу |

---

## Пошаговый план изменений

### Шаг 1 — `shared` (фундамент)
1. Перенести `shared/axios.instance.ts` → `shared/api/axiosInstance.ts`
2. Создать `shared/api/index.ts` (public API)
3. Перенести `CustomHooks/useDebounce.tsx` → `shared/lib/hooks/useDebounce.ts`
4. Создать `shared/lib/index.ts`
5. Создать `shared/ui/index.ts` (заглушка)

### Шаг 2 — `entities` (бизнес-сущности)
1. Создать `entities/user/model/types.ts` — вынести тип `User`
2. Перенести `redux/user.slice.ts` → `entities/user/model/user.slice.ts` (обновить импорты)
3. Создать `entities/user/index.ts`
4. Создать `entities/post/model/types.ts` — тип `Post`
5. Перенести `Pages/common/OnePost.tsx` → `entities/post/ui/PostCard.tsx`
6. Создать `entities/post/index.ts`
7. Перенести `useReducer/types/typesHookUseReducer.ts` → `entities/product/model/types.ts`
8. Перенести `useReducer/reducerProducts/reducerProducts.ts` → `entities/product/model/reducer.ts`
9. Создать `entities/product/index.ts`

### Шаг 3 — `features` (пользовательские действия)
1. Перенести `redux/auth.slice.ts` → `features/auth/model/auth.slice.ts` (обновить импорт `$api`)
2. Создать `features/auth/index.ts`
3. Перенести `Context/ThemeContext.tsx` → `features/theme-toggle/model/ThemeContext.ts`
4. Перенести `CustomHooks/useTheme.tsx` → `features/theme-toggle/lib/useTheme.ts`
5. Перенести `Pages/common/Example.tsx` → `features/theme-toggle/ui/ThemeToggle.tsx`
6. Создать `features/theme-toggle/index.ts`

### Шаг 4 — `widgets` (составные UI-блоки)
1. Перенести `Layout/Layout.tsx` → `widgets/layout/ui/Layout.tsx` (обновить импорты навигации)
2. Создать `widgets/layout/index.ts`

### Шаг 5 — `pages` (страницы)
1. Перенести `Pages/Main.tsx` → `pages/main/ui/MainPage.tsx` + `index.ts`
2. Перенести `Pages/Post/Post.tsx` → `pages/posts/ui/PostsPage.tsx` + `index.ts`
3. Перенести `Pages/HookFormBasic/FormRegistrationBasic.tsx` + `Pages/MUIFormAdvanced/MUIForm.tsx` → `pages/form-validation/ui/FormValidationPage.tsx` + `pages/form-validation/ui/MUIForm.tsx` + `index.ts`
4. Собрать `Pages/Parent/Parent.tsx` + `Pages/Child/Child.tsx` + `Pages/Calculation.tsx` + `Pages/DataFetcher.tsx` → `pages/memo/ui/MemoPage.tsx` + вспомогательные компоненты + `index.ts`
5. Перенести `useReducer/HookUseReducer.tsx` → `pages/use-reducer/ui/UseReducerPage.tsx` + `index.ts`

### Шаг 6 — `app` (инициализация)
1. Перенести `redux/store.ts` → `app/store/index.ts`
2. Перенести `Providers/ThemeProvider.tsx` → `app/providers/ThemeProvider.tsx`
3. Создать `app/providers/index.tsx` — композиция провайдеров
4. Создать `app/router/index.tsx` — конфигурация роутера
5. Превратить `main.tsx` → `app/index.tsx` (обновить `main.tsx` как тонкий entry-point)

### Шаг 7 — Обновление `vite.config.ts`
1. Добавить алиас `@` → `src/` для удобства импортов
2. Обновить `tsconfig.app.json` — добавить `paths` для алиаса `@`

### Шаг 8 — Очистка
1. Удалить старые директории: `Context/`, `CustomHooks/`, `Layout/`, `Pages/`, `Providers/`, `redux/`, `useReducer/`, `shared/` (старая)
2. Удалить пустой файл `Child2.tsx`
3. Проверить, что приложение собирается и работает

---

## Карта перемещения файлов

| Исходный путь | Целевой путь (FSD) |
|---|---|
| `main.tsx` | `main.tsx` (тонкий entry) + `app/index.tsx` |
| `shared/axios.instance.ts` | `shared/api/axiosInstance.ts` |
| `CustomHooks/useDebounce.tsx` | `shared/lib/hooks/useDebounce.ts` |
| `CustomHooks/useTheme.tsx` | `features/theme-toggle/lib/useTheme.ts` |
| `Context/ThemeContext.tsx` | `features/theme-toggle/model/ThemeContext.ts` |
| `Providers/ThemeProvider.tsx` | `app/providers/ThemeProvider.tsx` |
| `redux/store.ts` | `app/store/index.ts` |
| `redux/user.slice.ts` | `entities/user/model/user.slice.ts` |
| `redux/auth.slice.ts` | `features/auth/model/auth.slice.ts` |
| `useReducer/types/typesHookUseReducer.ts` | `entities/product/model/types.ts` |
| `useReducer/reducerProducts/reducerProducts.ts` | `entities/product/model/reducer.ts` |
| `useReducer/HookUseReducer.tsx` | `pages/use-reducer/ui/UseReducerPage.tsx` |
| `Pages/Main.tsx` | `pages/main/ui/MainPage.tsx` |
| `Pages/Post/Post.tsx` | `pages/posts/ui/PostsPage.tsx` |
| `Pages/common/OnePost.tsx` | `entities/post/ui/PostCard.tsx` |
| `Pages/common/Example.tsx` | `features/theme-toggle/ui/ThemeToggle.tsx` |
| `Pages/HookFormBasic/FormRegistrationBasic.tsx` | `pages/form-validation/ui/FormValidationPage.tsx` |
| `Pages/MUIFormAdvanced/MUIForm.tsx` | `pages/form-validation/ui/MUIForm.tsx` |
| `Pages/Parent/Parent.tsx` | `pages/memo/ui/MemoPage.tsx` |
| `Pages/Child/Child.tsx` | `pages/memo/ui/ChildDemo.tsx` |
| `Pages/Calculation.tsx` | `pages/memo/ui/Calculation.tsx` |
| `Pages/DataFetcher.tsx` | `pages/memo/ui/DataFetcher.tsx` |
| `Layout/Layout.tsx` | `widgets/layout/ui/Layout.tsx` |
| `Pages/Child/Child2.tsx` | ❌ удалить (пустой файл) |

---

## Граф зависимостей (направление импортов)

```
app
 ├── pages
 │    ├── widgets
 │    ├── features
 │    ├── entities
 │    └── shared
 ├── widgets
 │    ├── features
 │    ├── entities
 │    └── shared
 ├── features
 │    ├── entities
 │    └── shared
 ├── entities
 │    └── shared
 └── shared (ни от кого не зависит)
```

---

## Ожидаемый результат

- ✅ Чёткое разделение по слоям FSD
- ✅ Public API через `index.ts` для каждого слайса
- ✅ Однонаправленный граф зависимостей
- ✅ Изоляция слайсов внутри одного слоя
- ✅ Алиас `@/` для удобных импортов
- ✅ Легко масштабировать: добавлять новые features/entities/pages

---

**Жду одобрения перед началом изменений.**
