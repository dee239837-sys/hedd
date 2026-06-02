# A 股股票分析应用

## 项目简介

一个基于 Vue 3 + TypeScript 的 A 股股票分析 Web 应用，提供实时行情查询、技术指标分析和 AI 综合研究报告功能。

## 核心功能

- **股票搜索** - 支持代码/名称实时搜索，500ms 响应
- **当日分时走势** - 价格曲线 + 成交量柱状图，交易时段自动刷新
- **技术指标面板** - MA5/MA10/MA20、RSI、MACD 多维度分析
- **近 5 日历史走势** - 日 K 线图展示近期趋势
- **AI 综合分析报告** - Gemini 2.5 Pro 生成专业分析报告

## 技术栈

| 类别 | 技术 |
|------|------|
| 前端框架 | Vue 3.5 + TypeScript 5.7 |
| 构建工具 | Vite 6.2 |
| UI 组件库 | Element Plus 2.9 |
| 图表库 | ECharts 5.5 + vue-echarts 7.0 |
| 状态管理 | Pinia 3.0 |
| HTTP 客户端 | Axios 1.8 |
| 路由 | Vue Router 4.5 |

## 项目结构

```
src/
├── api/              # API 服务层
│   └── client.ts     # Axios 实例配置
├── components/       # Vue 组件
│   ├── StockSearch.vue
│   ├── IntradayChart.vue
│   ├── TechIndicators.vue
│   ├── HistoryChart.vue
│   └── AIAnalysisReport.vue
├── types/            # TypeScript 类型定义
│   ├── stock.ts
│   ├── intraday.ts
│   ├── indicators.ts
│   ├── kline.ts
│   └── analysis.ts
├── router/           # 路由配置
├── stores/           # Pinia 状态管理
├── utils/            # 工具函数
└── views/            # 页面视图
```

## 开发指南

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 运行测试

```bash
npm test
```

## 外部 API

- **股票行情 API** - `/api/stocks/*`（需配置后端服务）
- **Gemini AI API** - `/api/ai/analyze`（需配置后端服务）

## 代理配置

开发服务器配置了反向代理：

```typescript
// vite.config.ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3001',
      changeOrigin: true
    }
  },
  allowedHosts: ['.monkeycode-ai.online']
}
```

## 相关文档

- [架构文档](./ARCHITECTURE.md)
- [接口定义](./INTERFACES.md)
- [开发者指南](./DEVELOPER_GUIDE.md)
