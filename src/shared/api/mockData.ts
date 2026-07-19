import { OrderOption, Product, ProductUnit } from '../types'

// ── Бренды ──────────────────────────────────────────────────────

const BRANDS = [
  'Сельские просторы',
  'Фермерское',
  'Деревенские традиции',
  'Домашний вкус',
  'Свежий луг',
  'Отборное',
  'Натуральный продукт',
  'Экофарм',
  'Премиум',
  'Классика вкуса',
  'Золотая нива',
  'Солнечный день',
  'Зелёная долина',
  'Добрая еда',
]

// ── Шаблоны товаров ─────────────────────────────────────────────

interface ProductTemplate {
  name: string
  category: string
  unit: ProductUnit
  basePrice: number
}

const PRODUCT_TEMPLATES: ProductTemplate[] = [
  // Молочные
  { name: 'Молоко',             category: 'Молочные',            unit: 'шт', basePrice: 85  },
  { name: 'Кефир',              category: 'Молочные',            unit: 'шт', basePrice: 75  },
  { name: 'Творог',             category: 'Молочные',            unit: 'шт', basePrice: 120 },
  { name: 'Сметана',            category: 'Молочные',            unit: 'шт', basePrice: 90  },
  { name: 'Ряженка',            category: 'Молочные',            unit: 'шт', basePrice: 70  },
  { name: 'Йогурт питьевой',    category: 'Молочные',            unit: 'шт', basePrice: 65  },
  { name: 'Масло сливочное',    category: 'Молочные',            unit: 'шт', basePrice: 180 },
  { name: 'Сыр Российский',     category: 'Молочные',            unit: 'шт', basePrice: 250 },
  { name: 'Сыр Гауда',          category: 'Молочные',            unit: 'шт', basePrice: 320 },
  { name: 'Сырок глазированный',category: 'Молочные',            unit: 'шт', basePrice: 45  },

  // Мясо и птица
  { name: 'Куриная грудка',     category: 'Мясо и птица',        unit: 'кг', basePrice: 320 },
  { name: 'Куриное бедро',      category: 'Мясо и птица',        unit: 'кг', basePrice: 220 },
  { name: 'Куриное филе',       category: 'Мясо и птица',        unit: 'кг', basePrice: 350 },
  { name: 'Фарш куриный',       category: 'Мясо и птица',        unit: 'кг', basePrice: 280 },
  { name: 'Говядина мякоть',    category: 'Мясо и птица',        unit: 'кг', basePrice: 650 },
  { name: 'Свинина шея',        category: 'Мясо и птица',        unit: 'кг', basePrice: 480 },
  { name: 'Фарш смешанный',     category: 'Мясо и птица',        unit: 'кг', basePrice: 360 },
  { name: 'Сосиски молочные',   category: 'Мясо и птица',        unit: 'шт', basePrice: 185 },
  { name: 'Колбаса Докторская', category: 'Мясо и птица',        unit: 'шт', basePrice: 220 },
  { name: 'Ветчина',            category: 'Мясо и птица',        unit: 'шт', basePrice: 270 },

  // Рыба и морепродукты
  { name: 'Лосось',             category: 'Рыба',                unit: 'кг', basePrice: 1200 },
  { name: 'Треска',             category: 'Рыба',                unit: 'кг', basePrice: 380  },
  { name: 'Минтай',             category: 'Рыба',                unit: 'кг', basePrice: 260  },
  { name: 'Сельдь',             category: 'Рыба',                unit: 'кг', basePrice: 220  },
  { name: 'Скумбрия',           category: 'Рыба',                unit: 'кг', basePrice: 290  },
  { name: 'Форель',             category: 'Рыба',                unit: 'кг', basePrice: 890  },
  { name: 'Горбуша',            category: 'Рыба',                unit: 'кг', basePrice: 440  },

  // Овощи
  { name: 'Томаты',             category: 'Овощи',               unit: 'кг', basePrice: 120 },
  { name: 'Огурцы',             category: 'Овощи',               unit: 'кг', basePrice: 100 },
  { name: 'Картофель',          category: 'Овощи',               unit: 'кг', basePrice: 45  },
  { name: 'Лук репчатый',       category: 'Овощи',               unit: 'кг', basePrice: 35  },
  { name: 'Морковь',            category: 'Овощи',               unit: 'кг', basePrice: 40  },
  { name: 'Капуста белокочанная',category: 'Овощи',              unit: 'кг', basePrice: 35  },
  { name: 'Перец болгарский',   category: 'Овощи',               unit: 'кг', basePrice: 180 },
  { name: 'Баклажан',           category: 'Овощи',               unit: 'кг', basePrice: 130 },
  { name: 'Кабачок',            category: 'Овощи',               unit: 'кг', basePrice: 80  },
  { name: 'Свёкла',             category: 'Овощи',               unit: 'кг', basePrice: 45  },

  // Фрукты
  { name: 'Яблоки',             category: 'Фрукты',              unit: 'кг', basePrice: 110 },
  { name: 'Груши',              category: 'Фрукты',              unit: 'кг', basePrice: 140 },
  { name: 'Бананы',             category: 'Фрукты',              unit: 'кг', basePrice: 95  },
  { name: 'Апельсины',          category: 'Фрукты',              unit: 'кг', basePrice: 130 },
  { name: 'Мандарины',          category: 'Фрукты',              unit: 'кг', basePrice: 160 },
  { name: 'Виноград',           category: 'Фрукты',              unit: 'кг', basePrice: 220 },
  { name: 'Киви',               category: 'Фрукты',              unit: 'кг', basePrice: 180 },
  { name: 'Манго',              category: 'Фрукты',              unit: 'кг', basePrice: 350 },

  // Напитки
  { name: 'Сок апельсиновый',   category: 'Напитки',             unit: 'шт', basePrice: 120 },
  { name: 'Сок яблочный',       category: 'Напитки',             unit: 'шт', basePrice: 110 },
  { name: 'Вода газированная',  category: 'Напитки',             unit: 'шт', basePrice: 65  },
  { name: 'Вода негазированная',category: 'Напитки',             unit: 'шт', basePrice: 55  },
  { name: 'Лимонад',            category: 'Напитки',             unit: 'шт', basePrice: 85  },
  { name: 'Квас',               category: 'Напитки',             unit: 'шт', basePrice: 95  },
  { name: 'Морс клюквенный',    category: 'Напитки',             unit: 'шт', basePrice: 130 },

  // Хлеб и выпечка
  { name: 'Хлеб пшеничный',    category: 'Хлеб и выпечка',      unit: 'шт', basePrice: 55  },
  { name: 'Хлеб ржаной',       category: 'Хлеб и выпечка',      unit: 'шт', basePrice: 60  },
  { name: 'Батон нарезной',     category: 'Хлеб и выпечка',      unit: 'шт', basePrice: 45  },
  { name: 'Лаваш',              category: 'Хлеб и выпечка',      unit: 'шт', basePrice: 50  },
  { name: 'Хлеб Бородинский',   category: 'Хлеб и выпечка',      unit: 'шт', basePrice: 65  },
  { name: 'Тостовый хлеб',      category: 'Хлеб и выпечка',      unit: 'шт', basePrice: 75  },

  // Крупы и макароны
  { name: 'Гречка',             category: 'Крупы и макароны',    unit: 'шт', basePrice: 110 },
  { name: 'Рис длиннозёрный',   category: 'Крупы и макароны',    unit: 'шт', basePrice: 95  },
  { name: 'Овсяные хлопья',     category: 'Крупы и макароны',    unit: 'шт', basePrice: 85  },
  { name: 'Перловая крупа',     category: 'Крупы и макароны',    unit: 'шт', basePrice: 70  },
  { name: 'Макароны спагетти',  category: 'Крупы и макароны',    unit: 'шт', basePrice: 75  },
  { name: 'Макароны пенне',     category: 'Крупы и макароны',    unit: 'шт', basePrice: 75  },
  { name: 'Вермишель',          category: 'Крупы и макароны',    unit: 'шт', basePrice: 65  },

  // Снеки и сладкое
  { name: 'Чипсы картофельные', category: 'Снеки и сладкое',     unit: 'шт', basePrice: 120 },
  { name: 'Сухарики ржаные',    category: 'Снеки и сладкое',     unit: 'шт', basePrice: 65  },
  { name: 'Орехи кешью',        category: 'Снеки и сладкое',     unit: 'шт', basePrice: 380 },
  { name: 'Орехи грецкие',      category: 'Снеки и сладкое',     unit: 'шт', basePrice: 290 },
  { name: 'Шоколад молочный',   category: 'Снеки и сладкое',     unit: 'шт', basePrice: 150 },
  { name: 'Шоколад горький',    category: 'Снеки и сладкое',     unit: 'шт', basePrice: 170 },
  { name: 'Печенье овсяное',    category: 'Снеки и сладкое',     unit: 'шт', basePrice: 95  },
  { name: 'Мармелад',           category: 'Снеки и сладкое',     unit: 'шт', basePrice: 130 },
  { name: 'Зефир',              category: 'Снеки и сладкое',     unit: 'шт', basePrice: 145 },

  // Заморозка
  { name: 'Пельмени',           category: 'Заморозка',           unit: 'шт', basePrice: 350 },
  { name: 'Вареники с картошкой',category: 'Заморозка',          unit: 'шт', basePrice: 280 },
  { name: 'Вареники с вишней',  category: 'Заморозка',           unit: 'шт', basePrice: 290 },
  { name: 'Блины с мясом',      category: 'Заморозка',           unit: 'шт', basePrice: 320 },
  { name: 'Мороженое пломбир',  category: 'Заморозка',           unit: 'шт', basePrice: 120 },
  { name: 'Замороженные овощи', category: 'Заморозка',           unit: 'шт', basePrice: 180 },
  { name: 'Рыбные палочки',     category: 'Заморозка',           unit: 'шт', basePrice: 240 },

  // Масло и соусы
  { name: 'Масло подсолнечное', category: 'Масло и соусы',       unit: 'шт', basePrice: 165 },
  { name: 'Масло оливковое',    category: 'Масло и соусы',       unit: 'шт', basePrice: 480 },
  { name: 'Кетчуп томатный',    category: 'Масло и соусы',       unit: 'шт', basePrice: 90  },
  { name: 'Майонез',            category: 'Масло и соусы',       unit: 'шт', basePrice: 120 },
  { name: 'Горчица',            category: 'Масло и соусы',       unit: 'шт', basePrice: 65  },
  { name: 'Соус соевый',        category: 'Масло и соусы',       unit: 'шт', basePrice: 110 },

  // Консервы
  { name: 'Тушёнка говяжья',    category: 'Консервы',            unit: 'шт', basePrice: 280 },
  { name: 'Шпроты в масле',     category: 'Консервы',            unit: 'шт', basePrice: 150 },
  { name: 'Горошек зелёный',    category: 'Консервы',            unit: 'шт', basePrice: 75  },
  { name: 'Кукуруза сладкая',   category: 'Консервы',            unit: 'шт', basePrice: 75  },
  { name: 'Фасоль красная',     category: 'Консервы',            unit: 'шт', basePrice: 80  },
  { name: 'Томаты в с/с',       category: 'Консервы',            unit: 'шт', basePrice: 85  },
]

// ── Категории ────────────────────────────────────────────────────

export const CATEGORIES: string[] = [...new Set(PRODUCT_TEMPLATES.map((t) => t.category))]

// ── Генератор ────────────────────────────────────────────────────
//
// Комбинирует шаблоны × бренды → 1000+ уникальных позиций.
// Цена детерминирована: одна и та же позиция всегда стоит одинаково.

export function generateProducts(count: number = 1000): Product[] {
  const products: Product[] = []

  outer: for (let b = 0; b < BRANDS.length; b++) {
    for (let t = 0; t < PRODUCT_TEMPLATES.length; t++) {
      const template = PRODUCT_TEMPLATES[t]
      const brand = BRANDS[b]
      const id = String(products.length + 1)

      // Цена ±20% от базовой, детерминирована по индексу бренда
      const priceMultiplier = 0.82 + (b % 5) * 0.09
      const price = Math.round(template.basePrice * priceMultiplier)

      products.push({
        id,
        name: `${template.name} «${brand}»`,
        category: template.category,
        price,
        unit: template.unit,
        imageUrl: `https://picsum.photos/seed/${id}/200/200`,
      })

      if (products.length >= count) break outer
    }
  }

  return products
}

// ── Опции заказа ─────────────────────────────────────────────────

export const ORDER_OPTIONS: OrderOption[] = [
  {
    id: 'leave_at_door',
    label: 'Оставить у двери',
    description: 'Курьер оставит заказ у двери и уйдёт',
  },
  {
    id: 'call_on_delivery',
    label: 'Позвонить при доставке',
    description: 'Курьер позвонит за 5 минут до прибытия',
  },
  {
    id: 'do_not_ring',
    label: 'Не звонить в дверь',
    description: 'Курьер напишет в мессенджер',
  },
  {
    id: 'contactless',
    label: 'Бесконтактная доставка',
    description: 'Курьер не будет передавать заказ из рук в руки',
  },
]
