import type { StockSuggestion } from '@/types/stock'
import type { IntradayData, IntradayStats } from '@/types/intraday'
import type { TechIndicatorData } from '@/types/indicators'
import type { DailyKLine } from '@/types/kline'
import type { AIAnalysisResult } from '@/types/analysis'

export const mockStocks: StockSuggestion[] = [
  { code: '600519', name: '贵州茅台', exchange: 'SH' },
  { code: '000858', name: '五 粮 液', exchange: 'SZ' },
  { code: '601318', name: '中国平安', exchange: 'SH' },
  { code: '600036', name: '招商银行', exchange: 'SH' },
  { code: '000651', name: '格力电器', exchange: 'SZ' }
]

export function generateMockIntradayData(): { dataList: IntradayData[], stats: IntradayStats } {
  const dataList: IntradayData[] = []
  const basePrice = 1850.50
  
  for (let hour = 9; hour <= 15; hour++) {
    if (hour === 12) continue 
    
    for (let minute = 0; minute < 60; minute += 5) {
      if (hour === 9 && minute < 30) continue
      if (hour === 11 && minute > 30) continue
      if (hour === 15 && minute > 0) continue
      
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
      const price = basePrice + (Math.random() - 0.5) * 20
      dataList.push({
        time,
        price: parseFloat(price.toFixed(2)),
        volume: Math.floor(Math.random() * 1000) + 100,
        average: parseFloat((price * 0.95).toFixed(2))
      })
    }
  }

  const prices = dataList.map(d => d.price)
  const stats: IntradayStats = {
    open: prices[0],
    close: prices[prices.length - 1],
    high: Math.max(...prices),
    low: Math.min(...prices),
    changePercent: parseFloat(((stats.close - stats.open) / stats.open * 100).toFixed(2))
  }
  stats.changePercent = parseFloat(((stats.close - stats.open) / stats.open * 100).toFixed(2))

  return { dataList, stats }
}

export function generateMockTechIndicators(): TechIndicatorData {
  return {
    ma5: 1845.30,
    ma10: 1838.75,
    ma20: 1825.60,
    rsi: {
      value: 58.5,
      status: 'neutral'
    },
    macd: {
      dif: 12.5,
      dea: 10.2,
      histogram: 4.6
    }
  }
}

export function generateMockKLine(days: number = 5): DailyKLine[] {
  const kLines: DailyKLine[] = []
  const basePrice = 1850
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    
    const open = basePrice + (Math.random() - 0.5) * 30
    const close = open + (Math.random() - 0.5) * 20
    const high = Math.max(open, close) + Math.random() * 10
    const low = Math.min(open, close) - Math.random() * 10
    
    kLines.push({
      date: dateStr,
      open: parseFloat(open.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      volume: Math.floor(Math.random() * 10000) + 5000,
      turnover: parseFloat((close * Math.random() * 10000).toFixed(2)),
      changePercent: parseFloat(((close - open) / open * 100).toFixed(2))
    })
  }
  
  return kLines
}

export function generateMockAIAnalysis(): AIAnalysisResult {
  return {
    trend: 'bullish',
    supportLevels: [1820.00, 1800.00, 1780.00],
    resistanceLevels: [1870.00, 1890.00, 1910.00],
    recommendation: 'hold',
    reasoning: '当日分时图显示股价呈现震荡上行趋势，成交量温和放大。技术指标方面，MA5 上穿 MA10 形成金叉，RSI 处于中性区域显示动能健康，MACD 红柱放大显示多头动能增强。近 5 日 K 线形成上升通道，股价在通道内稳健运行。综合判断短期趋势偏多，但需关注前期高点压力。',
    riskWarnings: [
      '大盘整体走势存在不确定性',
      '近期市场成交量可能萎缩',
      '外部宏观经济数据即将公布'
    ],
    generatedAt: new Date().toISOString()
  }
}
