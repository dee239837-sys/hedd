import apiClient from './client'
import type { StockSuggestion, ApiResponse } from '@/types/stock'
import type { IntradayData, IntradayStats } from '@/types/intraday'
import type { TechIndicatorData } from '@/types/indicators'
import type { DailyKLine } from '@/types/kline'

interface FetchIntradayResponse {
  data: {
    dataList: IntradayData[]
    stats: IntradayStats
  }
}

interface FetchIndicatorsResponse {
  data: TechIndicatorData
}

interface FetchKLineResponse {
  data: DailyKLine[]
}

export async function searchStocks(keyword: string): Promise<StockSuggestion[]> {
  const response = await apiClient.get<ApiResponse<StockSuggestion[]>>('/stocks/search', {
    params: { q: keyword }
  })
  return response.data.data || []
}

export async function fetchIntradayData(code: string): Promise<{ 
  dataList: IntradayData[]
  stats: IntradayStats
}> {
  const response = await apiClient.get<FetchIntradayResponse>(`/stocks/${code}/intraday`)
  return response.data.data
}

export async function fetchTechIndicators(code: string): Promise<TechIndicatorData> {
  const response = await apiClient.get<FetchIndicatorsResponse>(`/stocks/${code}/indicators`)
  return response.data.data
}

export async function fetchDailyKLine(code: string, days: number = 5): Promise<DailyKLine[]> {
  const response = await apiClient.get<FetchKLineResponse>(`/stocks/${code}/kline`, {
    params: { days }
  })
  return response.data.data
}
