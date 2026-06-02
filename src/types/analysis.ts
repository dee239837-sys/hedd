export type TrendType = 'bullish' | 'bearish' | 'neutral'
export type RecommendationType = 'buy' | 'hold' | 'sell' | 'wait'

export interface AIAnalysisResult {
  trend: TrendType
  supportLevels: number[]
  resistanceLevels: number[]
  recommendation: RecommendationType
  reasoning: string
  riskWarnings: string[]
  generatedAt: string
}

export interface AnalysisInput {
  stockCode: string
  stockName: string
  intradayStats: IntradayStats
  intradayData: import('./intraday').IntradayData[]
  techIndicators: import('./indicators').TechIndicatorData
  historyKLine: import('./kline').DailyKLine[]
}
