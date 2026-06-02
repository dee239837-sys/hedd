import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { StockInfo } from '@/types/stock'
import type { IntradayData, IntradayStats } from '@/types/intraday'
import type { TechIndicatorData } from '@/types/indicators'
import type { DailyKLine } from '@/types/kline'
import type { AIAnalysisResult } from '@/types/analysis'
import { 
  searchStocks, 
  fetchIntradayData, 
  fetchTechIndicators, 
  fetchDailyKLine 
} from '@/api/stockApi'
import { generateAIReport } from '@/api/aiAnalysisApi'
import type { AbortController } from 'abortcontroller-polyfill'

interface StockState {
  currentStock: StockInfo | null
  suggestions: any[]
  intradayData: IntradayData[]
  intradayStats: IntradayStats | null
  techIndicators: TechIndicatorData | null
  historyKLine: DailyKLine[]
  aiAnalysis: AIAnalysisResult | null
  loading: boolean
  error: string | null
  searchLoading: boolean
  refreshTimer: number | null
  abortControllers: AbortController[]
}

export const useStockStore = defineStore('stock', () => {
  const currentStock = ref<StockInfo | null>(null)
  const suggestions = ref<any[]>([])
  const intradayData = ref<IntradayData[]>([])
  const intradayStats = ref<IntradayStats | null>(null)
  const techIndicators = ref<TechIndicatorData | null>(null)
  const historyKLine = ref<DailyKLine[]>([])
  const aiAnalysis = ref<AIAnalysisResult | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const searchLoading = ref(false)
  const refreshTimer = ref<number | null>(null)
  const abortControllers = ref<AbortController[]>([])

  const hasSelectedStock = computed(() => currentStock.value !== null)

  function createAbortController(): AbortController {
    const controller = new AbortController()
    abortControllers.value.push(controller)
    return controller
  }

  function cancelPendingRequests() {
    abortControllers.value.forEach(controller => {
      controller.abort()
    })
    abortControllers.value = []
    
    if (refreshTimer.value) {
      clearInterval(refreshTimer.value)
      refreshTimer.value = null
    }
  }

  function clearError() {
    error.value = null
  }

  async function searchStocksAction(keyword: string) {
    if (!keyword.trim()) {
      suggestions.value = []
      return
    }

    searchLoading.value = true
    clearError()

    try {
      const results = await searchStocks(keyword)
      suggestions.value = results
    } catch (err: any) {
      console.error('Search failed:', err)
      error.value = '搜索失败，请重试'
      suggestions.value = []
    } finally {
      searchLoading.value = false
    }
  }

  async function selectStock(stockCode: string, stockName: string, exchange: string) {
    cancelPendingRequests()
    clearError()
    
    currentStock.value = {
      code: stockCode,
      name: stockName,
      exchange: exchange as 'SH' | 'SZ',
      currentPrice: 0,
      changePercent: 0,
      changeAmount: 0,
      updatedAt: new Date().toISOString()
    }
    
    await Promise.all([
      fetchIntradayDataAction(stockCode),
      fetchTechIndicatorsAction(stockCode),
      fetchDailyKLineAction(stockCode, 5)
    ])

    startAutoRefresh(stockCode)
  }

  async function fetchIntradayDataAction(stockCode: string) {
    loading.value = true
    clearError()

    try {
      const controller = createAbortController()
      const result = await fetchIntradayData(stockCode)
      intradayData.value = result.dataList
      intradayStats.value = result.stats
      
      if (currentStock.value) {
        currentStock.value.currentPrice = result.stats.close
        currentStock.value.changePercent = result.stats.changePercent
      }
    } catch (err: any) {
      console.error('Fetch intraday failed:', err)
      if (err.name !== 'AbortError') {
        error.value = '获取分时数据失败'
      }
    } finally {
      loading.value = false
    }
  }

  async function fetchTechIndicatorsAction(stockCode: string) {
    loading.value = true
    clearError()

    try {
      const result = await fetchTechIndicators(stockCode)
      techIndicators.value = result
    } catch (err: any) {
      console.error('Fetch indicators failed:', err)
      if (err.name !== 'AbortError') {
        error.value = '获取技术指标失败'
      }
    } finally {
      loading.value = false
    }
  }

  async function fetchDailyKLineAction(stockCode: string, days: number = 5) {
    loading.value = true
    clearError()

    try {
      const result = await fetchDailyKLine(stockCode, days)
      historyKLine.value = result
    } catch (err: any) {
      console.error('Fetch kline failed:', err)
      if (err.name !== 'AbortError') {
        error.value = '获取历史数据失败'
      }
    } finally {
      loading.value = false
    }
  }

  async function fetchAIAnalysisAction() {
    if (!currentStock.value || !techIndicators.value || !intradayStats.value) {
      error.value = '数据不完整，无法生成分析'
      return
    }

    loading.value = true
    clearError()

    try {
      const result = await generateAIReport({
        stockCode: currentStock.value.code,
        stockName: currentStock.value.name,
        intradayStats: intradayStats.value,
        intradayData: intradayData.value,
        techIndicators: techIndicators.value,
        historyKLine: historyKLine.value
      })
      aiAnalysis.value = result
    } catch (err: any) {
      console.error('AI analysis failed:', err)
      error.value = 'AI 分析生成失败'
    } finally {
      loading.value = false
    }
  }

  function startAutoRefresh(stockCode: string) {
    const now = new Date()
    const hours = now.getHours()
    const minutes = now.getMinutes()
    const currentTime = hours * 60 + minutes

    const morningStart = 9 * 60 + 30
    const morningEnd = 11 * 60 + 30
    const afternoonStart = 13 * 60
    const afternoonEnd = 15 * 60

    const isTradingTime = (currentTime >= morningStart && currentTime <= morningEnd) ||
                          (currentTime >= afternoonStart && currentTime <= afternoonEnd)

    if (isTradingTime) {
      refreshTimer.value = window.setInterval(() => {
        fetchIntradayDataAction(stockCode)
        fetchTechIndicatorsAction(stockCode)
      }, 3 * 60 * 1000)
    }
  }

  function getFormattedUpdateTime(): string {
    if (!currentStock.value) return ''
    const date = new Date(currentStock.value.updatedAt)
    return date.toLocaleString('zh-CN')
  }

  return {
    currentStock,
    suggestions,
    intradayData,
    intradayStats,
    techIndicators,
    historyKLine,
    aiAnalysis,
    loading,
    error,
    searchLoading,
    hasSelectedStock,
    searchStocksAction,
    selectStock,
    fetchIntradayDataAction,
    fetchTechIndicatorsAction,
    fetchDailyKLineAction,
    fetchAIAnalysisAction,
    cancelPendingRequests,
    getFormattedUpdateTime
  }
})
