export { apiService, MockApiService } from './MockApiService'
export { generateProducts, ORDER_OPTIONS } from './mockData'
export {
  BelowMinimumError,
  InsufficientStockError,
  ServiceUnavailableError,
  isOrderError,
  isAnalyticsError,
} from './errors'
export type { KnownOrderError, KnownAnalyticsError } from './errors'
