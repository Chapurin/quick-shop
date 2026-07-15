# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Стек

- **Платформа:** Expo (Managed Workflow) + **Development Build** (не Expo Go)
- **Навигация:** Expo Router (file-based, stack + modal)
- **State management:** Zustand
- **Server state:** TanStack Query
- **UI Kit:** React Native Paper v5 (иконки через `@expo/vector-icons/MaterialCommunityIcons`, настраивается в `PaperProvider.settings.icon`)
- **Стилизация:** Unistyles **v3** (`StyleSheet.create` + `useUnistyles`) — требует JSI/nitro-modules, поэтому Development Build обязателен
- **Список товаров:** `@shopify/flash-list`
- **Язык:** TypeScript strict

## Архитектура

Feature-Sliced Design (FSD). Направление импортов строго снизу вверх:

```
shared → entities → features → widgets → pages → app
```

```
src/
  app/              # Expo Router layout files, провайдеры
  features/         # бизнес-действия (submit-order, track-analytics)
  entities/         # доменные модели + UI (product, cart)
  widgets/          # композитные блоки (product-list, cart-summary, order-options)
  shared/
    api/            # MockApiService, generateProducts, errors
    types/          # общие TypeScript-типы
    ui/             # кастомные компоненты через Unistyles
    lib/            # theme/ — единый источник цветов
```

## Навигация

Expo Router с файловой структурой в `app/`:

```
app/
  _layout.tsx        # root Stack + провайдеры (QueryClient, PaperProvider, Unistyles init)
  index.tsx          # каталог товаров
  order.tsx          # оформление заказа (presentation: 'modal')
  order-success.tsx  # успешный заказ (presentation: 'modal')
```

## Стилизация

**Правило:** Paper компоненты (Snackbar, Checkbox, Dialog, Badge) используются напрямую. Всё кастомное — через Unistyles v3.

Unistyles инициализируется один раз в `app/_layout.tsx` через импорт `src/shared/lib/theme/unistyles.ts`. Единый источник цветов — `shared/lib/theme/colors.ts`.

```ts
// Unistyles v3 API
import { StyleSheet } from 'react-native-unistyles'

const styles = StyleSheet.create((theme) => ({
  card: { backgroundColor: theme.colors.surface, borderRadius: theme.radius.md },
}))

// Если нужен theme в JSX (не в стилях):
const { theme } = useUnistyles()
```

Babel-плагин `react-native-unistyles/plugin` подключён в `babel.config.js`.

## Моки и ошибки

`MockApiService` в `shared/api/` имитирует бэкенд со случайными ошибками:

- `submitOrder` — 15% `ServiceUnavailableError`, 10% `InsufficientStockError`
- `sendAnalyticsEvent` — 25% `ServiceUnavailableError`

Ошибки — классы с `readonly type` для discriminated union без `instanceof`:

```ts
type OrderError =
  | { type: "SERVICE_UNAVAILABLE" }
  | { type: "INSUFFICIENT_STOCK"; productName: string }
  | { type: "BELOW_MINIMUM"; minimum: number; current: number };
```

## Данные

- `generateProducts(1000)` — детерминированная генерация в `shared/api/mockData.ts`
- Картинки: `https://picsum.photos/seed/{id}/200/200`
- `ORDER_OPTIONS` — 4 фиксированные опции заказа
- Минимальная сумма заказа: `MIN_ORDER_AMOUNT = 1000` (₽)

## Ошибки — UX

- **Аналитика:** Paper `Snackbar` (не блокирует UI, исчезает автоматически)
- **Ошибки заказа:** Paper `Dialog` с конкретным текстом и кнопкой действия
- Каждый тип ошибки имеет свой текст — switch по `error.type`

## Конвенции

- Компоненты Paper импортируются напрямую в `entities/*/ui/` и `widgets/*/` — без обёрток
- Кастомные компоненты — обязательно через `StyleSheet` из `react-native-unistyles`
- `features/` и `entities/` не импортируют друг друга горизонтально

## Коммиты

[Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>(<scope>): <description>

[тело — необязательно]

[футер(ы) — необязательно]
```

**Type:**

| type       | когда использовать                                               |
| ---------- | ---------------------------------------------------------------- |
| `feat`     | новая функциональность (в SemVer — MINOR)                        |
| `fix`      | исправление бага (в SemVer — PATCH)                              |
| `refactor` | изменение кода без изменения поведения                           |
| `perf`     | изменение, улучшающее производительность                         |
| `style`    | форматирование, не влияющее на логику (отступы, точки с запятой) |
| `test`     | добавление/исправление тестов                                    |
| `docs`     | изменения только в документации (включая `CLAUDE.md`)            |
| `build`    | сборка, зависимости, `app.json`, `eas.json`, `babel.config.js`   |
| `ci`       | конфигурация CI/CD, EAS Build/Submit workflows                   |
| `chore`    | прочие изменения без правки `src`/`app` (конфиги, `.gitignore`)  |
| `revert`   | откат предыдущего коммита                                        |

**Scope** — слайс FSD, которого касается коммит (без слоя, только имя слайса):

- `product`, `cart` — `entities/*`
- `add-to-cart`, `submit-order`, `track-analytics` — `features/*`
- `product-list`, `cart-summary`, `order-options` — `widgets/*`
- `theme`, `api`, `ui` — `shared/*`
- `router` — файлы в `app/` (Expo Router)

Если изменение затрагивает весь проект или несколько слайсов сразу — scope опускается: `chore: update dependencies`.

**Description:**

- в повелительном наклонении, с маленькой буквы: `add`, не `added`/`adds`
- без точки в конце
- отвечает на вопрос "что делает коммит", а не "что было сделано"

**Breaking changes** — один из двух способов (можно оба сразу):

1. `!` перед `:` в заголовке: `feat(cart)!: remove legacy discount field`
2. Футер `BREAKING CHANGE: <описание>` (обязательно с двоеточием и пробелом)

**Примеры:**

```
feat(cart): add quantity stepper to cart item
fix(submit-order): retry on ServiceUnavailableError
refactor(product-list): extract FlashList renderItem to separate component
perf(product-list): memoize renderItem to avoid re-renders
docs: describe Conventional Commits rules
chore: bump expo to 57.0.6
feat(order-options)!: replace radio group with checkbox list

BREAKING CHANGE: order-options теперь возвращает string[] вместо string
```

## Команды

```bash
npm run ios    # Expo Development Build для iOS (требует prebuild)
npm run tsc    # TypeScript проверка
npx expo prebuild          # генерация ios/ и android/ директорий
npx expo run:ios           # сборка и запуск на симуляторе
```
