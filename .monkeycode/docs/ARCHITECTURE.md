# 系统架构

## 整体架构

```mermaid
graph TB
    subgraph Client["前端客户端"]
        UI[用户界面层<br/>Vue Components]
        Store[状态管理<br/>Pinia Store]
        API[API 服务层<br/>Axios]
    end
    
    subgraph Proxy["代理层"]
        Vite[Vite DevServer<br/>反向代理]
    end
    
    subgraph External["外部服务"]
        StockAPI[股票行情 API]
        Gemini[Gemini 2.5 Pro API]
    end
    
    UI --> Store
    UI --> API
    API --> Vite
    Vite --> StockAPI
    Vite --> Gemini
```

## 目录架构

```
/workspace/
├── src/
│   ├── api/              # API 服务层
│   │   └── client.ts     # Axios 实例配置和拦截器
│   ├── components/       # 可复用组件
│   │   ├── StockSearch.vue     # 股票搜索组件
│   │   ├── IntradayChart.vue   # 分时图组件
│   │   ├── TechIndicators.vue  # 技术指标组件
│   │   ├── HistoryChart.vue    # 历史 K 线组件
│   │   └── AIAnalysisReport.vue # AI 分析报告组件
│   ├── types/            # TypeScript 类型定义
│   │   ├── stock.ts      # 股票基础类型
│   │   ├── intraday.ts   # 分时数据类型
│   │   ├── indicators.ts # 技术指标类型
│   │   ├── kline.ts      # K 线数据类型
│   │   └── analysis.ts   # AI 分析类型
│   ├── router/           # Vue Router 配置
│   │   └── index.ts      # 路由定义
│   ├── stores/           # Pinia Stores（待实现）
│   ├── utils/            # 工具函数（待实现）
│   ├── views/            # 页面视图
│   │   ├── Home.vue      # 首页
│   │   └── StockDetail.vue # 股票详情页
│   ├── App.vue           # 根组件
│   └── main.ts           # 应用入口
├── .monkeycode/
│   ├── docs/             # 项目文档
│   └── specs/            # 功能规格说明
├── package.json          # 项目配置
├── vite.config.ts        # Vite 配置
└── tsconfig.json         # TypeScript 配置
```

## 组件架构

### 组件层级关系

```
App.vue (根组件)
└── RouterView
    ├── Home.vue
    │   └── StockSearch.vue
    └── StockDetail.vue
        ├── StockSearch.vue
        ├── IntradayChart.vue
        ├── TechIndicators.vue
        ├── HistoryChart.vue
        └── AIAnalysisReport.vue
```

### 数据流

```mermaid
sequenceDiagram
    participant U as 用户
    participant C as 组件
    participant S as Store
    participant A as API
    participant E as 外部服务
    
    U->>C: 输入搜索关键词
    C->>A: 调用 search()
    A->>E: 请求股票数据
    E-->>A: 返回数据
    A-->>C: 返回搜索结果
    C->>U: 展示搜索建议
    U->>C: 选择股票
    C->>S: 更新当前股票
    C->>C: 路由跳转
```

## 路由设计

| 路径 | 组件 | 参数 | 说明 |
|------|------|------|------|
| `/` | Home.vue | 无 | 首页，提供搜索入口 |
| `/stock/:code` | StockDetail.vue | code: 股票代码 | 股票详情页 |

## 类型系统

所有 TypeScript 接口定义在 `src/types/` 目录下：

- **stock.ts** - 股票基础信息、搜索建议
- **intraday.ts** - 分时数据、统计信息
- **indicators.ts** - 技术指标（MA/RSI/MACD）
- **kline.ts** - 日 K 线数据
- **analysis.ts** - AI 分析结果

## API 设计

### 股票 API（待实现）

```typescript
GET /api/stocks/search?q={keyword}
GET /api/stocks/{code}/intraday
GET /api/stocks/{code}/indicators
GET /api/stocks/{code}/kline?days=5
```

### AI 分析 API（待实现）

```typescript
POST /api/ai/analyze
Body: {
  stockCode: string
  stockName: string
  intradayStats: IntradayStats
  intradayData: IntradayData[]
  techIndicators: TechIndicatorData
  historyKLine: DailyKLine[]
}
```

## 状态管理（待实现）

使用 Pinia 管理全局状态：

- **当前股票信息** - code, name, exchange
- **实时行情数据** - price, change, volume
- **技术指标数据** - MA, RSI, MACD
- **加载状态** - loading, error
- **请求取消** - AbortController

## 开发服务器

- **端口**: 5173
- **代理**: `/api` → `http://localhost:3001`
- **允许的主机**: `.monkeycode-ai.online`

## 下一步开发

1. 实现 Pinia Store（`src/stores/stockStore.ts`）
2. 实现技术指标计算工具（`src/utils/indicators.ts`）
3. 完善各组件的数据绑定和交互逻辑
4. 实现 API 服务层的具体方法
5. 编写单元测试
