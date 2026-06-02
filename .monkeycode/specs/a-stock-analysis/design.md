# A 股股票分析应用

Feature Name: a-stock-analysis
Updated: 2026-06-02

## Description

一个 A 股股票分析 Web 应用，提供股票搜索、当日分时走势图、技术指标面板、近 5 日历史走势和 AI 综合分析报告功能。

## Architecture

```mermaid
graph TB
    subgraph Client["前端 (Vue 3 + TypeScript)"]
        UI[用户界面层]
        Components[组件层]
        Store[状态管理 (Pinia)]
        API[API 服务层]
    end
    
    subgraph Services["外部服务"]
        StockAPI[股票行情 API]
        GeminiAPI[Gemini 2.5 Pro API]
    end
    
    UI --> Components
    Components --> Store
    Components --> API
    API --> StockAPI
    API --> GeminiAPI
    
    style Client fill:#e1f5ff
    style Services fill:#fff4e1
```

### 架构说明

- **前端框架**: Vue 3 + TypeScript + Vite
- **UI 组件库**: Element Plus
- **图表库**: ECharts
- **状态管理**: Pinia
- **HTTP 客户端**: Axios
- **外部 API**: 
  - 股票行情数据 API（如 Alpha Vantage、聚宽、Tushare 等）
  - Gemini 2.5 Pro API（AI 分析）

## Components and Interfaces

### 1. 股票搜索组件 (StockSearch)

```typescript
interface StockSearchProps {
  placeholder?: string
  debounceMs?: number
}

interface StockSuggestion {
  code: string
  name: string
  exchange: string
}

// Events
- 'select': (stock: StockSuggestion) => void
```

### 2. 分时图组件 (IntradayChart)

```typescript
interface IntradayChartProps {
  stockCode: string
  data: IntradayData[]
  loading: boolean
}

interface IntradayData {
  time: string      // HH:mm
  price: number
  volume: number
  average: number   // 均价
}

interface IntradayStats {
  open: number
  close: number
  high: number
  low: number
  changePercent: number
}
```

### 3. 技术指标面板组件 (TechIndicators)

```typescript
interface TechIndicatorsProps {
  stockCode: string
  loading: boolean
}

interface TechIndicatorData {
  ma5: number
  ma10: number
  ma20: number
  rsi: {
    value: number
    status: 'oversold' | 'neutral' | 'overbought'
  }
  macd: {
    dif: number
    dea: number
    histogram: number
  }
}
```

### 4. 历史走势组件 (HistoryChart)

```typescript
interface HistoryChartProps {
  stockCode: string
  days?: number
}

interface DailyKLine {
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
```

### 5. AI 分析报告组件 (AIAnalysisReport)

```typescript
interface AIAnalysisReportProps {
  stockCode: string
  onAnalyze: () => Promise<void>
}

interface AIAnalysisResult {
  trend: 'bullish' | 'bearish' | 'neutral'
  supportLevels: number[]
  resistanceLevels: number[]
  recommendation: 'buy' | 'hold' | 'sell' | 'wait'
  reasoning: string
  riskWarnings: string[]
  generatedAt: string
}
```

### 6. API 服务层

```typescript
// services/stockApi.ts
interface StockApiService {
  search(keyword: string): Promise<StockSuggestion[]>
  getIntraday(code: string): Promise<IntradayData[]>
  getTechIndicators(code: string): Promise<TechIndicatorData>
  getDailyKLine(code: string, days: number): Promise<DailyKLine[]>
}

// services/aiAnalysisApi.ts
interface AIAnalysisService {
  generateReport(data: AnalysisInput): Promise<AIAnalysisResult>
}

interface AnalysisInput {
  stockCode: string
  stockName: string
  intradayStats: IntradayStats
  intradayData: IntradayData[]
  techIndicators: TechIndicatorData
  historyKLine: DailyKLine[]
}
```

## Data Models

### 股票基本信息

```typescript
interface StockInfo {
  code: string
  name: string
  exchange: 'SH' | 'SZ'
  currentPrice: number
  changePercent: number
  changeAmount: number
  updatedAt: string
}
```

### 分页响应

```typescript
interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}
```

## Correctness Properties

### 数据一致性

1. 所有价格数据保留 2 位小数
2. 涨跌幅百分比保留 2 位小数
3. 成交量单位为手（1 手 = 100 股）
4. 时间格式统一为 ISO 8601 或 HH:mm

### 计算准确性

1. MA(N) = 最近 N 个交易日收盘价的算术平均
2. RSI(14) = 100 - 100 / (1 + RS), RS = 14 日平均涨幅 / 14 日平均跌幅
3. MACD: 
   - EMA(12) = 收盘价 × 2/(12+1) + 前一日 EMA(12) × (1-2/(12+1))
   - EMA(26) = 收盘价 × 2/(26+1) + 前一日 EMA(26) × (1-2/(26+1))
   - DIF = EMA(12) - EMA(26)
   - DEA = DIF 的 9 日 EMA
   - MACD 柱 = (DIF - DEA) × 2

### 状态管理

1. 同一时间只加载一只股票的数据
2. 切换股票时自动取消未完成的请求
3. 错误状态需保留错误信息以供展示

## Error Handling

### 错误类型

| 错误类型 | HTTP 状态码 | 用户提示 | 处理策略 |
|---------|-----------|---------|---------|
| 股票不存在 | 404 | "未找到相关股票" | 清空当前数据，显示错误 |
| API 超时 | 408 | "请求超时，请重试" | 自动重试 1 次 |
| 网络错误 | - | "网络连接失败" | 显示重试按钮 |
| 数据异常 | 500 | "数据暂不可用" | 显示降级内容 |
| AI 服务不可用 | 503 | "AI 分析暂不可用" | 隐藏 AI 分析入口 |

### 错误边界

1. 每个组件独立处理错误，不影响其他模块
2. 全局错误处理器捕获未处理的异常
3. 错误日志上报至监控系统

## Test Strategy

### 单元测试

- 工具函数测试：数据格式化、指标计算
- 组件测试：渲染逻辑、事件处理
- Store 测试：状态变更、副作用

### 集成测试

- API 服务层 mock 测试
- 组件间数据流测试
- 路由切换测试

### E2E 测试

- 完整搜索流程
- 股票详情页加载
- AI 分析报告生成

### 测试工具

- Vitest: 单元测试
- Vue Test Utils: 组件测试
- Playwright: E2E 测试

## References

[^1]: (Vue 3 Docs) - [Vue.js 官方文档](https://vuejs.org/)
[^2]: (ECharts Docs) - [Apache ECharts 文档](https://echarts.apache.org/)
[^3]: (Gemini API) - [Google Gemini API 文档](https://ai.google.dev/)
[^4]: (EARS Pattern) - [EARS 需求语法规范](https://www REQB.org/)
