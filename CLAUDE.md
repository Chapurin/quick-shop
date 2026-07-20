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
shared → entities → features → widgets → screens → app
```

```
src/
  app/
    providers/      # AppProviders: QueryClient, ThemeProvider, PaperProvider
    router/          # файлы-маршруты Expo Router (см. «Навигация»)
  screens/          # экраны: вся логика и разметка (catalog, cart, order, order-success, profile)
    catalog/
      index.ts             # публичный API слайса
      ui/
        CatalogPage/
          index.ts
          CatalogPage.tsx
          styles.ts
  widgets/          # композитные блоки (product-list, cart-list, cart-summary, category-filter, order-options)
  features/         # бизнес-действия: submit-order (Order из entities/order), track-analytics (CartChangeAction/AnalyticsEvent — свои типы в model/, мок-отправка в api/)
  entities/         # доменные модели + UI
    product/          # Product, ProductUnit (model/), generateProducts + CATEGORIES (api/), ProductCard (ui/)
    cart/             # CartItem (model/), useCartStore (model/), CartLineItem (ui/)
    order/            # Order, OrderOption, OrderResult, MIN_ORDER_AMOUNT, ORDER_OPTIONS (model/) — без UI
  shared/
    api/            # errors.ts (ServiceUnavailableError и т.п. — общие для нескольких фич, без доменных типов)
    lib/            # theme/, async.ts (delay/randomBetween — общие для мок-реализаций фич)
    ui/             # кастомные компоненты через Unistyles (в т.ч. TabBarIcons — иконки для таб-навигации)
    lib/            # theme/ — единый источник цветов
```

**Правило:** папка `src/app/router/` (Expo Router) отвечает **только** за структуру навигации — маршруты, `Tabs.Screen`/`Stack.Screen` опции (`title`, `presentation`, `headerShown` и т.п.) и монтирование провайдеров. Никакой бизнес-логики и разметки внутри её файлов быть не должно — каждый файл-маршрут только реэкспортирует компонент экрана из `src/screens/*`:

```ts
// src/app/router/index.tsx
export { CatalogPage as default } from '@screens/catalog'
```

Сама логика и UI экрана живут в `src/screens/<screen>/ui/*.tsx`, провайдеры — в `src/app/providers/`.

**Важно:** Expo Router по умолчанию ищет маршруты в `app/` в корне проекта или в `src/app`, если такая папка существует. Чтобы указать нестандартный путь `src/app/router` (а не просто `src/app`, который занят провайдерами), корень явно зафиксирован в `app.json`: `expo.extra.router.root = "./src/app/router"`. Не удалять и не менять это поле без обновления фактического расположения файлов-маршрутов.

**Важно:** `src/app/router/` сканируется Expo Router как дерево маршрутов целиком — **любой** `.ts`/`.tsx`-файл внутри неё (даже с `_` в начале имени файла или папки) становится роутом; исключения есть только для суффиксов `+api`/`+html`/`+middleware`/`+native-intent`. Поэтому никакие вспомогательные файлы (хелперы, рендер-пропсы для иконок и т.п.) внутри `src/app/router/` не хранить — только настоящие роуты и `_layout.tsx`.

## Навигация

Expo Router с файловой структурой в `src/app/router/`:

```
src/app/router/
  _layout.tsx         # root Tabs (Каталог / Корзина / Профиль) + AppProviders из src/app/providers
  index.tsx           # export { CatalogPage as default } from '@screens/catalog'
  profile.tsx         # export { ProfilePage as default } from '@screens/profile'
  cart/
    _layout.tsx         # вложенный Stack: список корзины → оформление → success
    index.tsx            # export { CartPage as default } from '@screens/cart'
    checkout.tsx           # export { OrderPage as default } from '@screens/order'
    success.tsx             # export { OrderSuccessPage as default } from '@screens/order-success' (headerShown: false, gestureEnabled: false)
```

## Структура компонента

**Правило:** каждый компонент (в `entities/*/ui`, `widgets/*`, `features/*/ui`, `shared/ui`, `screens/*/ui`) — это папка с 4 файлами:

```
ComponentName/
  index.ts          # реэкспорт наружу: компонент (+ типы, если нужны снаружи)
  ComponentName.tsx  # только компонент: JSX и логика, импортирует styles и types
  styles.ts          # StyleSheet.create((theme) => ({ ... }))
  types.ts           # Props и локальные типы компонента
```

```ts
// index.ts
export { ComponentName } from './ComponentName'
export type { ComponentNameProps } from './types'
```

```ts
// types.ts
export type ComponentNameProps = Readonly<{
  onPress: () => void
}>
```

**Правило:** пропсы — `readonly` через utility type `Readonly<{ ... }>`.

```ts
// styles.ts
import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create((theme) => ({
  container: { flex: 1, backgroundColor: theme.colors.background },
}))
```

```tsx
// ComponentName.tsx
import React from 'react'
import { View } from 'react-native'
import { styles } from './styles'
import type { ComponentNameProps } from './types'

export function ComponentName({ onPress }: ComponentNameProps) {
  return <View style={styles.container} />
}
```

Все новые компоненты создавать по этой структуре. Компонент без пропсов может не создавать `types.ts`.

**Правило:** не определять компонент (функцию, возвращающую JSX) внутри тела другого компонента — это создаёт новый инстанс/новую ссылку на каждый рендер и ломает переиспользование, мемоизацию, а для `renderItem`/`headerRight` и подобных render-пропов — приводит к лишним ремаунтам. Встречается в первую очередь в render-пропах: `Stack.Screen options.headerRight/headerLeft`, `PaperProvider settings.icon`, `renderItem` у `FlashList`/`FlatList` и т.п.

Как чинить:
- Если функция не зависит от локального состояния/пропов родителя — выносить как самостоятельный компонент по структуре из «Структура компонента» и передавать данные через пропы, а не через замыкание.
- Если функция обязана быть определена в теле родителя (нужен доступ к его пропам/состоянию через замыкание — как в `headerRight` или `renderItem`) — оборачивать в `useCallback` с корректными зависимостями, чтобы ссылка была стабильной между рендерами, а фактический JSX собирать из уже вынесенных именованных компонентов (не создавать новый компонент внутри самого коллбэка).

**Правило:** если вынесенный компонент используется только одним конкретным родителем и нигде за пределами него не переиспользуется — класть его не рядом с родителем (не как соседа в общей `ui/`), а вложенным приватным саб-компонентом внутри папки родителя, в собственный `ui/`:

```
ui/
  CatalogPage/
    index.ts
    CatalogPage.tsx
    styles.ts
    ui/                 # приватные саб-компоненты, видны только CatalogPage
      CartBadge/
        index.ts
        CartBadge.tsx
        styles.ts
        types.ts
```

Так по структуре сразу видно: `CartBadge` — деталь реализации `CatalogPage`, а не самостоятельный переиспользуемый компонент того же уровня. Если позже компонент понадобится в другом месте — поднять его туда, где он реально переиспользуется (соседний `widgets/*`, либо `entities/<domain>/ui`, если он представляет доменную сущность).

## Стилизация

**Правило:** Paper компоненты (Snackbar, Checkbox, Dialog, Badge) используются напрямую. Всё кастомное — через Unistyles v3.

Unistyles инициализируется один раз в `src/app/providers/AppProviders.tsx` через импорт `src/shared/lib/theme/unistyles.ts`. Единый источник цветов — `shared/lib/theme/colors.ts`.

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

### Тёмная тема

Зарегистрированы обе темы Unistyles — `light` и `dark` (ключи `lightPalette`/`darkPalette` в `colors.ts`), переключение автоматическое: `settings: { adaptiveThemes: true }` в `unistyles.ts` следует системной теме устройства. `Paper` не умеет слушать Unistyles сам, поэтому `AppProviders` реактивно выбирает `paperLightTheme`/`paperDarkTheme` по `rt.themeName` из `useUnistyles()` и передаёт как `theme` в `PaperProvider`. Кастомные стили ничего не знают о режиме — `theme.colors.*` в `StyleSheet.create` всегда указывает на активную палитру.

## Моки и ошибки

Каждая фича мокает свой бэкенд-вызов сама, в собственном `api/` (случайные ошибки через `delay`/`randomBetween` из `shared/lib/async`):

- `features/submit-order/api/submitOrder.ts` — 15% `ServiceUnavailableError`, 10% `InsufficientStockError`
- `features/track-analytics/api/sendAnalyticsEvent.ts` — 25% `ServiceUnavailableError`

Ошибки — классы с `readonly type` для discriminated union без `instanceof`:

```ts
type OrderError =
  | { type: "SERVICE_UNAVAILABLE" }
  | { type: "INSUFFICIENT_STOCK"; productName: string }
  | { type: "BELOW_MINIMUM"; minimum: number; current: number };
```

## Данные

- `generateProducts(1000)` — детерминированная генерация в `entities/product/api/mockProducts.ts`
- Картинки: `https://picsum.photos/seed/{id}/200/200`
- `ORDER_OPTIONS` — 4 фиксированные опции заказа, `entities/order`
- Минимальная сумма заказа: `MIN_ORDER_AMOUNT = 1000` (₽), `entities/order`

## Ошибки — UX

- **Аналитика:** факт успеха/ошибки отправки события фиксируется в консоль-логах (`console.log`/`console.error` в `useTrackCartChange`), без UI-уведомления
- **Ошибки заказа:** Paper `Dialog` с конкретным текстом и кнопкой действия
- Каждый тип ошибки имеет свой текст — switch по `error.type`

## Конвенции

- Компоненты Paper импортируются напрямую в `entities/*/ui/` и `widgets/*/` — без обёрток
- Кастомные компоненты — обязательно через `StyleSheet` из `react-native-unistyles`
- `features/` и `entities/` не импортируют друг друга горизонтально
- Новый компонент — папка из 4 файлов (`index.ts`, `ComponentName.tsx`, `styles.ts`, `types.ts`), см. «Структура компонента»
- Коммиты — Conventional Commits (`<type>(<scope>): <description>`), см. «Коммиты»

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

## Git-хуки

[Husky](https://typicode.github.io/husky/) — хуки лежат в `.husky/`, ставятся автоматически через `npm install` (`prepare` скрипт).

- **`pre-push`** — `npm run tsc && npm run lint` (проверка типов и линт перед пушем)
