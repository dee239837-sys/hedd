export interface IntradayData {
  time: string
  price: number
  volume: number
  average: number
}

export interface IntradayStats {
  open: number
  close: number
  high: number
  low: number
  changePercent: number
}
