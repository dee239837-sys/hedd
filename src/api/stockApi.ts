import type { StockSuggestion, ApiResponse } from '@/types/stock'
import type { IntradayData, IntradayStats } from '@/types/intraday'
import type { TechIndicatorData } from '@/types/indicators'
import type { DailyKLine } from '@/types/kline'
import { 
  mockStocks,
  generateMockIntradayData,
  generateMockTechIndicators,
  generateMockKLine
} from '@/mocks/stockMocks'

const USE_MOCK = true

export async function searchStocks(keyword: string): Promise<StockSuggestion[]> {
  if (USE_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockStocks.filter(s => 
      s.code.includes(keyword) || s.name.includes(keyword)
    )
  }

  const response = await fetch(`/api/stocks/search?q=${encodeURIComponent(keyword)}`)
  const result: ApiResponse<StockSuggestion[]> = await response.json()
  return result.data || []
}

export async function fetchIntradayData(code: string): Promise<{ 
  dataList: IntradayData[]
  stats: IntradayStats
}> {
  if (USE_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 500))
    return generateMockIntradayData()
  }

  const response = await fetch(`/api/stocks/${code}/intraday`)
  const result = await response.json()
  return result.data
}

export async function fetchTechIndicators(code: string): Promise<TechIndicatorData> {
  if (USE_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 400))
    return generateMockTechIndicators()
  }

  const response = await fetch(`/api/stocks/${code}/indicators`)
  const result = await response.json()
  return result.data
}

export async function fetchDailyKLine(code: string, days: number = 5): Promise<DailyKLine[]> {
  if (USE_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 400))
    return generateMockKLine(days)
  }

  const response = await fetch(`/api/stocks/${code}/kline?days=${days}`)
  const result = await response.json()
  return result.data
}
