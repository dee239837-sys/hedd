export interface DailyKLine {
  date: string
  open: number
  close: number
  high: number
  low: number
  volume: number
  turnover: number
  changePercent: number
  turnoverRate?: number
}
