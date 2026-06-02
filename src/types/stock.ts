export interface StockInfo {
  code: string
  name: string
  exchange: 'SH' | 'SZ'
  currentPrice: number
  changePercent: number
  changeAmount: number
  updatedAt: string
}

export interface StockSuggestion {
  code: string
  name: string
  exchange: string
}

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}
