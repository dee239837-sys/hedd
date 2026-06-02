export type RSIStatus = 'oversold' | 'neutral' | 'overbought'

export interface MACDData {
  dif: number
  dea: number
  histogram: number
}

export interface TechIndicatorData {
  ma5: number
  ma10: number
  ma20: number
  rsi: {
    value: number
    status: RSIStatus
  }
  macd: MACDData
}
