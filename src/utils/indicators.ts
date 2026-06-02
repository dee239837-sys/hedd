import type { DailyKLine } from '@/types/kline'
import type { TechIndicatorData } from '@/types/indicators'

export function calculateMA(data: number[], period: number): number {
  if (data.length === 0) return 0
  if (data.length < period) {
    const sum = data.reduce((a, b) => a + b, 0)
    return sum / data.length
  }
  
  const slice = data.slice(-period)
  const sum = slice.reduce((a, b) => a + b, 0)
  return sum / period
}

export function calculateEMA(data: number[], period: number, previousEMA?: number): number {
  if (data.length === 0) return 0
  
  const multiplier = 2 / (period + 1)
  
  if (previousEMA === undefined) {
    const sma = calculateMA(data, period)
    return sma
  }
  
  const latestValue = data[data.length - 1]
  return latestValue * multiplier + previousEMA * (1 - multiplier)
}

export function calculateRSI(kLines: DailyKLine[], period: number = 14): { value: number, status: 'oversold' | 'neutral' | 'overbought' } {
  if (kLines.length < period + 1) {
    return { value: 0, status: 'neutral' }
  }

  const changes = []
  for (let i = 1; i <= period; i++) {
    const change = kLines[kLines.length - i].close - kLines[kLines.length - i - 1].close
    changes.push(change)
  }

  const gains = changes.filter(c => c > 0)
  const losses = changes.filter(c => c < 0).map(c => Math.abs(c))

  const avgGain = gains.length > 0 ? gains.reduce((a, b) => a + b, 0) / period : 0
  const avgLoss = losses.length > 0 ? losses.reduce((a, b) => a + b, 0) / period : 0

  if (avgLoss === 0) {
    return { value: 100, status: 'overbought' }
  }

  const rs = avgGain / avgLoss
  const rsi = 100 - (100 / (1 + rs))

  let status: 'oversold' | 'neutral' | 'overbought' = 'neutral'
  if (rsi >= 70) {
    status = 'overbought'
  } else if (rsi <= 30) {
    status = 'oversold'
  }

  return { 
    value: parseFloat(rsi.toFixed(2)),
    status
  }
}

export function calculateMACD(kLines: DailyKLine[]): { dif: number, dea: number, histogram: number } {
  if (kLines.length < 26) {
    return { dif: 0, dea: 0, histogram: 0 }
  }

  const closes = kLines.map(k => k.close)
  
  let ema12 = calculateEMA(closes.slice(0, 12), 12)
  let ema26 = calculateEMA(closes.slice(0, 26), 26)

  for (let i = 12; i < closes.length; i++) {
    ema12 = calculateEMA([closes[i]], 12, ema12)
  }

  for (let i = 26; i < closes.length; i++) {
    ema26 = calculateEMA([closes[i]], 26, ema26)
  }

  const dif = ema12 - ema26
  
  const difValues = []
  for (let i = 0; i < Math.min(9, closes.length); i++) {
    const idx = closes.length - 9 + i
    const ema12Val = calculateEMA(closes.slice(0, idx + 1), 12)
    const ema26Val = calculateEMA(closes.slice(0, idx + 1), 26)
    difValues.push(ema12Val - ema26Val)
  }

  const dea = difValues.length > 0 ? calculateEMA(difValues, 9) : dif
  const histogram = (dif - dea) * 2

  return {
    dif: parseFloat(dif.toFixed(2)),
    dea: parseFloat(dea.toFixed(2)),
    histogram: parseFloat(histogram.toFixed(2))
  }
}

export function computeTechIndicators(kLines: DailyKLine[], intradayData: number[]): TechIndicatorData {
  const closes = kLines.map(k => k.close)

  const ma5 = calculateMA(closes, 5)
  const ma10 = calculateMA(closes, 10)
  const ma20 = calculateMA(closes, 20)
  
  const rsi = calculateRSI(kLines, 14)
  const macd = calculateMACD(kLines)

  return {
    ma5: parseFloat(ma5.toFixed(2)),
    ma10: parseFloat(ma10.toFixed(2)),
    ma20: parseFloat(ma20.toFixed(2)),
    rsi,
    macd
  }
}
