import type { OrderOption } from './types'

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
