export { apiService, MockApiService } from './MockApiService'
export { generateProducts, ORDER_OPTIONS, CATEGORIES } from './mockData'
export {
  BelowMinimumError,
  InsufficientStockError,
  ServiceUnavailableError,
  isOrderError,
  isAnalyticsError,
} from './errors'
export type { KnownOrderError, KnownAnalyticsError } from './errors'
