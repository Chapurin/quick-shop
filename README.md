# QuickShop

Демо-приложение продуктового магазина: каталог из 1000+ товаров с поиском и фильтром по категориям, корзина, оформление заказа и имитация нестабильного бэкенда (случайные ошибки сети/наличия товара).

## Стек

- **Платформа:** [Expo](https://expo.dev) (Managed Workflow) + Development Build (не Expo Go)
- **Навигация:** [Expo Router](https://expo.github.io/router/) — таб-навигация (Каталог / Корзина / Профиль) с вложенным стеком оформления заказа
- **State management:** [Zustand](https://github.com/pmndrs/zustand)
- **Server state:** [TanStack Query](https://tanstack.com/query)
- **UI Kit:** [React Native Paper v5](https://callstack.github.io/react-native-paper/)
- **Стилизация:** [Unistyles v3](https://www.unistyl.es/)
- **Список товаров:** [`@shopify/flash-list`](https://shopify.github.io/flash-list/)
- **Язык:** TypeScript (strict)

Архитектура — Feature-Sliced Design. Подробности по слоям, конвенциям структуры компонентов и коммитам см. в [`CLAUDE.md`](./CLAUDE.md).

## Возможности

- Каталог на 1000+ товаров с поиском по названию и фильтром по категориям
- Корзина: изменение количества, удаление товара, минимальная сумма заказа
- Оформление заказа с параметрами доставки, экраном подтверждения (товары/опции/сумма) и обработкой ошибок бэкенда (недоступность сервиса, недостаточно товара, заказ ниже минимума)
- Аналитика: событие на каждое изменение корзины/опций (полный перечень товаров и опций), факт успеха/неудачи отправки фиксируется в консоль-логах
- Тёмная тема — следует системным настройкам устройства

## Требования

- Node.js `20.19.4` (зафиксировано в `.nvmrc`)
- Xcode (для сборки под iOS) и/или Android Studio (для Android)
- [EAS CLI](https://docs.expo.dev/eas/) — только если нужна облачная сборка (`eas build`)

Приложение использует Development Build (JSI/nitro-modules для Unistyles v3), поэтому **не запускается в обычном Expo Go**.

## Установка

```bash
nvm use            # или установить Node версии из .nvmrc вручную
npm install         # husky ставит git-хуки автоматически через prepare
npx expo prebuild    # генерация ios/ и android/
```

## Запуск

```bash
npm run ios          # сборка и запуск Development Build в симуляторе iOS
npm run android       # то же для Android
```

При последующих запусках (после первого `prebuild`/`run:ios`) можно поднимать только Metro:

```bash
npm start
```

## Команды

| Команда | Назначение |
| --- | --- |
| `npm run tsc` | проверка типов (`tsc --noEmit`) |
| `npm run lint` | линт (`expo lint`) |
| `npm test` | тесты (Jest) |
| `npm run expo-doctor` | диагностика конфигурации Expo-проекта |
| `npm run expo-deps` | проверка совместимости версий зависимостей с текущим SDK |
| `npm run clean` | удалить `.expo` и `node_modules` |

Сборки через EAS (`android-dev`, `ios-dev`, `android-prod`, `ios-prod` и т.д.) — см. `package.json` и `eas.json`.

## Git-хуки

[Husky](https://typicode.github.io/husky/): `pre-push` прогоняет `npm run tsc && npm run lint` перед каждым пушем.

## Структура проекта

```
src/
  app/
    providers/      # AppProviders: QueryClient, ThemeProvider, PaperProvider
    router/          # файлы-маршруты Expo Router (корень зафиксирован в app.json)
  screens/          # экраны: catalog, cart, order, order-success, profile
  widgets/          # композитные блоки: product-list, cart-list, cart-summary, category-filter, order-options
  features/         # бизнес-действия, каждая со своим мок-эндпоинтом в api/
    submit-order/     # useSubmitOrder + api/submitOrder.ts
    track-analytics/    # useTrackCartChange + api/sendAnalyticsEvent.ts + model/ (AnalyticsEvent, CartChangeAction)
  entities/         # доменные модели + UI
    product/          # Product, ProductUnit (model/), generateProducts + CATEGORIES (api/), ProductCard (ui/)
    cart/             # CartItem (model/), useCartStore, CartLineItem (ui/)
    order/            # Order, OrderOption, OrderResult, MIN_ORDER_AMOUNT, ORDER_OPTIONS — без UI
  shared/
    api/            # errors.ts — общие для нескольких фич ошибки бэкенда (ServiceUnavailableError и т.п.)
    ui/             # кастомные компоненты через Unistyles (в т.ч. TabBarIcons — иконки табов)
    lib/            # theme/ — единый источник цветов, async.ts — delay/randomBetween для мок-задержек
```

Полное описание архитектуры, правил импортов и структуры компонента — в [`CLAUDE.md`](./CLAUDE.md).

## Коммиты

[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) — правила и примеры в [`CLAUDE.md`](./CLAUDE.md#коммиты).
