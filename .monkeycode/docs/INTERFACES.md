# 接口定义

## TypeScript 类型接口

### 股票基础类型 (`src/types/stock.ts`)

```typescript
// 股票基本信息
interface StockInfo {
  code: string              // 6 位股票代码
  name: string              // 股票名称
  exchange: 'SH' | 'SZ'     // 交易所：上海/深圳
  currentPrice: number      // 当前价格
  changePercent: number     // 涨跌幅（百分比）
  changeAmount: number      // 涨跌额
  updatedAt: string         // 最后更新时间（ISO 8601）
}

// 搜索建议项
interface StockSuggestion {
  code: string              // 股票代码
  name: string              // 股票名称
  exchange: string          // 交易所标识
}

// API 响应泛型接口
interface ApiResponse<T> {
  data: T                   // 响应数据
  success: boolean          // 是否成功
  message?: string          // 错误消息（可选）
}
```

### 分时数据类型 (`src/types/intraday.ts`)

```typescript
// 单条分时数据
interface IntradayData {
  time: string              // 时间 HH:mm
  price: number             // 价格
  volume: number            // 成交量（手）
  average: number           // 均价
}

// 分时统计信息
interface IntradayStats {
  open: number              // 开盘价
  close: number             // 收盘价
  high: number              // 最高价
  low: number               // 最低价
  changePercent: number     // 涨跌幅
}
```

### 技术指标类型 (`src/types/indicators.ts`)

```typescript
// RSI 状态
type RSIStatus = 'oversold' | 'neutral' | 'overbought'

// MACD 数据
interface MACDData {
  dif: number               // DIF 线（快线）
  dea: number               // DEA 线（慢线）
  histogram: number         // MACD 柱
}

// 技术指标汇总
interface TechIndicatorData {
  ma5: number               // 5 日均线
  ma10: number              // 10 日均线
  ma20: number              // 20 日均线
  rsi: {
    value: number           // RSI 值 (0-100)
    status: RSIStatus       // 超卖/中性/超买
  }
  macd: MACDData            // MACD 指标
}
```

### K 线数据类型 (`src/types/kline.ts`)

```typescript
interface DailyKLine {
  date: string              // 日期 YYYY-MM-DD
  open: number              // 开盘价
  close: number             // 收盘价
  high: number              // 最高价
  low: number               // 最低价
  volume: number            // 成交量（手）
  turnover: number          // 成交额（元）
  changePercent: number     // 涨跌幅
  turnoverRate?: number     // 换手率（可选）
}
```

### AI 分析类型 (`src/types/analysis.ts`)

```typescript
// 趋势判断
type TrendType = 'bullish' | 'bearish' | 'neutral'

// 操作建议
type RecommendationType = 'buy' | 'hold' | 'sell' | 'wait'

// AI 分析结果
interface AIAnalysisResult {
  trend: TrendType                  // 趋势判断
  supportLevels: number[]           // 支撑位列表
  resistanceLevels: number[]        // 阻力位列表
  recommendation: RecommendationType // 操作建议
  reasoning: string                 // 推理说明
  riskWarnings: string[]            // 风险提示列表
  generatedAt: string               // 生成时间
}

// AI 分析输入参数
interface AnalysisInput {
  stockCode: string                 // 股票代码
  stockName: string                 // 股票名称
  intradayStats: IntradayStats      // 分时统计
  intradayData: IntradayData[]      // 分时数据
  techIndicators: TechIndicatorData // 技术指标
  historyKLine: DailyKLine[]        // 历史 K 线
}
```

## 组件接口

### StockSearch 组件

```typescript
// Props
interface StockSearchProps {
  placeholder?: string    // 占位符文本
  debounceMs?: number     // 防抖延迟（默认 500ms）
}

// Events
interface StockSearchEmits {
  (e: 'select', stock: StockSuggestion): void
}
```

### IntradayChart 组件

```typescript
// Props
interface IntradayChartProps {
  stockCode: string       // 股票代码
  data: IntradayData[]    // 分时数据
  loading: boolean        // 加载状态
}
```

### TechIndicators 组件

```typescript
// Props
interface TechIndicatorsProps {
  stockCode: string       // 股票代码
  loading: boolean        // 加载状态
}
```

### HistoryChart 组件

```typescript
// Props
interface HistoryChartProps {
  stockCode: string       // 股票代码
  days?: number           // 天数（默认 5）
}
```

### AIAnalysisReport 组件

```typescript
// Props
interface AIAnalysisReportProps {
  stockCode: string                      // 股票代码
  onAnalyze: () => Promise<void>         // 分析回调
}
```

## API 服务接口

### 股票 API (`src/api/stockApi.ts`)

```typescript
interface StockApiService {
  search(keyword: string): Promise<StockSuggestion[]>
  getIntraday(code: string): Promise<IntradayData[]>
  getTechIndicators(code: string): Promise<TechIndicatorData>
  getDailyKLine(code: string, days: number): Promise<DailyKLine[]>
}
```

### AI 分析 API (`src/api/aiAnalysisApi.ts`)

```typescript
interface AIAnalysisService {
  generateReport(data: AnalysisInput): Promise<AIAnalysisResult>
}
```

## HTTP 请求规范

### 请求头

```json
{
  "Content-Type": "application/json"
}
```

### 响应格式

所有 API 响应统一格式：

```json
{
  "data": {},
  "success": true,
  "message": "可选的错误消息"
}
```

### 错误处理

| HTTP 状态码 | 含义 | 处理策略 |
|-----------|------|---------|
| 200 | 成功 | 解析 data 字段 |
| 404 | 资源不存在 | 显示"未找到"提示 |
| 408 | 请求超时 | 自动重试 1 次 |
| 500 | 服务器错误 | 显示降级内容 |
| 503 | 服务不可用 | 隐藏相关功能入口 |

## 数据格式规范

### 数值精度

- **价格** - 保留 2 位小数
- **涨跌幅** - 保留 2 位小数（百分比）
- **成交量** - 整数（单位：手）
- **成交额** - 2 位小数（单位：元）

### 时间格式

- **ISO 8601** - `YYYY-MM-DDTHH:mm:ssZ`
- **时间** - `HH:mm`
- **日期** - `YYYY-MM-DD`

## Pinia Store 接口（待实现）

```typescript
interface StockState {
  currentStock: StockInfo | null
  suggestions: StockSuggestion[]
  intradayData: IntradayData[]
  techIndicators: TechIndicatorData | null
  historyKLine: DailyKLine[]
  aiAnalysis: AIAnalysisResult | null
  loading: boolean
  error: string | null
}

interface StockActions {
  searchStocks(keyword: string): Promise<void>
  selectStock(stock: StockSuggestion): Promise<void>
  fetchIntradayData(): Promise<void>
  fetchTechIndicators(): Promise<void>
  fetchDailyKLine(): Promise<void>
  fetchAIAnalysis(): Promise<void>
  cancelPendingRequests(): void
}
```
