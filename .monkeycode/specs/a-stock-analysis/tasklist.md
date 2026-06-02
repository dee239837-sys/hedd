# 实施计划

- [x] 1. 初始化 Vue 3 项目结构
   - 使用 Vite 创建 Vue 3 + TypeScript 项目
   - 配置项目基础设置（tsconfig.json、vite.config.ts）
   - 安装核心依赖（vue、vue-router、pinia、axios）

- [x] 2. 安装 UI 和图表库
   - [x] 2.1 安装 Element Plus 组件库
     - 安装 element-plus 包
     - 配置全局引入或按需引入
   
   - [x] 2.2 安装 ECharts 图表库
     - 安装 echarts 和 vue-echarts
     - 配置基础图表主题

- [x] 3. 创建类型定义文件
   - [x] 3.1 创建股票基础类型定义 (src/types/stock.ts)
     - 定义 StockInfo 接口
     - 定义 StockSuggestion 接口
     - 定义 ApiResponse 泛型接口

   - [x] 3.2 创建分时图类型定义 (src/types/intraday.ts)
     - 定义 IntradayData 接口
     - 定义 IntradayStats 接口

   - [x] 3.3 创建技术指标类型定义 (src/types/indicators.ts)
     - 定义 TechIndicatorData 接口
     - 定义 RSIStatus 类型
     - 定义 MACDData 接口

   - [x] 3.4 创建 K 线类型定义 (src/types/kline.ts)
     - 定义 DailyKLine 接口

   - [x] 3.5 创建 AI 分析类型定义 (src/types/analysis.ts)
     - 定义 AIAnalysisResult 接口
     - 定义 AnalysisInput 接口
     - 定义 TrendType、RecommendationType 联合类型

- [x] 4. 创建 API 服务层
   - [x] 4.1 创建 Axios 实例配置 (src/api/client.ts)
     - 配置基础 URL 和超时时间
     - 添加请求/响应拦截器
     - 处理通用错误

   - [x] 4.2 实现股票搜索 API (src/api/stockApi.ts)
     - 实现 search() 函数
     - 实现 getIntraday() 函数
     - 实现 getTechIndicators() 函数
     - 实现 getDailyKLine() 函数

   - [x] 4.3 实现 AI 分析 API (src/api/aiAnalysisApi.ts)
     - 实现 generateReport() 函数
     - 构造 Gemini API 请求 prompt

- [x] 5. 创建 Pinia 状态管理
   - [x] 5.1 创建股票 Store (src/stores/stockStore.ts)
     - 定义当前股票状态
     - 定义搜索建议状态
     - 定义 loading 和 error 状态

   - [x] 5.2 实现股票 Store Actions
     - 实现 searchStocks() action
     - 实现 selectStock() action
     - 实现 fetchIntradayData() action
     - 实现 fetchTechIndicators() action
     - 实现 fetchDailyKLine() action
     - 实现 fetchAIAnalysis() action
     - 实现 cancelPendingRequests() action（切换股票时取消请求）

- [ ] 6. 实现股票搜索组件
   - [ ] 6.1 创建 StockSearch 组件 (src/components/StockSearch.vue)
     - 实现搜索输入框
     - 实现防抖搜索（500ms）
     - 实现搜索建议下拉列表
     - 实现键盘导航（上下箭头、回车）

   - [ ] 6.2 实现 StockSearch 样式
     - 添加 Element Plus 样式覆盖
     - 实现响应式布局

- [ ] 7. 实现当日分时走势图组件
   - [ ] 7.1 创建 IntradayChart 组件 (src/components/IntradayChart.vue)
     - 实现 ECharts 配置（双 Y 轴：价格 + 成交量）
     - 实现价格曲线绘制
     - 实现成交量柱状图绘制
     - 实现 tooltip 交互

   - [ ] 7.2 实现核心数据展示
     - 展示开盘价、收盘价
     - 展示最高价、最低价
     - 展示涨跌幅（带颜色标识）

   - [ ] 7.3 实现交易时段自动刷新
     - 检测当前时间是否在交易时段
     - 交易时段内每 3 分钟自动刷新
     - 使用 AbortController 取消未请求

- [ ] 8. 实现技术指标面板组件
   - [ ] 8.1 创建 TechIndicators 组件 (src/components/TechIndicators.vue)
     - 实现 MA5/MA10/MA20 展示卡片
     - 实现 RSI 指标展示（带超买/超卖状态颜色）
     - 实现 MACD 指标展示（DIF、DEA、MACD 柱）

   - [ ] 8.2 实现指标计算工具函数 (src/utils/indicators.ts)
     - 实现 calculateMA() 函数
     - 实现 calculateRSI() 函数
     - 实现 calculateMACD() 函数
     - 实现 calculateEMA() 辅助函数

   - [ ] 8.3 实现指标状态指示器
     - RSI > 70 显示超买（红色）
     - RSI < 30 显示超卖（绿色）
     - MACD 柱正负显示红绿色

- [ ] 9. 实现近 5 日历史走势组件
   - [ ] 9.1 创建 HistoryChart 组件 (src/components/HistoryChart.vue)
     - 实现日 K 线图绘制（蜡烛图）
     - 实现 K 线下方的成交量柱状图
     - 实现悬停 tooltip 展示详细数据

   - [ ] 9.2 实现 K 线数据格式化
     - 实现阴阳 K 线颜色（涨红跌绿）
     - 实现日期格式化

- [ ] 10. 实现 AI 综合分析报告组件
   - [ ] 10.1 创建 AIAnalysisReport 组件 (src/components/AIAnalysisReport.vue)
     - 实现"AI 分析"按钮
     - 实现 loading 状态和进度提示
     - 实现分析报告展示区域

   - [ ] 10.2 实现报告展示模板
     - 实现走势判断展示（看涨/看跌/震荡，带颜色）
     - 实现支撑位/阻力位列表
     - 实现操作建议（买入/持有/卖出/观望）
     - 实现推理说明文本区域
     - 实现风险提示列表

   - [ ] 10.3 实现重试机制
     - 失败后显示重试按钮
     - 实现错误信息展示

- [ ] 11. 实现主页面布局
   - [ ] 11.1 创建股票详情页 (src/views/StockDetail.vue)
     - 实现整体页面布局（响应式网格）
     - 集成股票搜索组件
     - 集成分时图组件
     - 集成技术指标组件
     - 集成历史走势组件
     - 集成 AI 分析报告组件

   - [ ] 11.2 实现股票信息头部
     - 展示股票名称和代码
     - 展示当前价格和涨跌幅
     - 展示最后更新时间戳
     - 实现手动刷新按钮

   - [ ] 11.3 实现错误边界处理
     - 实现全局错误提示
     - 实现组件级错误处理
     - 实现降级展示

- [ ] 12. 实现路由和首页
   - [ ] 12.1 配置 Vue Router (src/router/index.ts)
     - 配置首页路由 /
     - 配置股票详情页路由 /stock/:code

   - [ ] 12.2 创建首页 (src/views/Home.vue)
     - 展示搜索入口
     - 展示热门股票（可选）
     - 引导用户使用搜索功能

- [ ] 13. 配置开发服务器反向代理
   - [ ] 13.1 配置 Vite 代理 (vite.config.ts)
     - 配置 /api 代理到后端服务
     - 配置 allowedHosts 为 .monkeycode-ai.online

- [ ] 14.* 编写单元测试
   - [ ] 14.1* 为技术指标计算函数编写测试 (src/utils/__tests__/indicators.test.ts)
     - 测试 MA 计算准确性
     - 测试 RSI 计算准确性
     - 测试 MACD 计算准确性
     - 测试边界情况（空数据、单点数据）

   - [ ] 14.2* 为 API 服务层编写测试 (src/api/__tests__/stockApi.test.ts)
     - 使用 mock 数据测试 search() 函数
     - 测试 getIntraday() 函数
     - 测试错误处理逻辑

   - [ ] 14.3* 为组件编写测试 (src/components/__tests__/*.test.ts)
     - 测试 StockSearch 组件的搜索和选择
     - 测试 IntradayChart 组件的渲染
     - 测试 TechIndicators 组件的指标显示

- [ ] 15. 检查点 - 确保所有测试通过
   - 运行测试命令验证所有测试通过
   - 如有测试失败，修复代码或测试

- [ ] 16. 配置项目文档
   - [ ] 16.1 创建项目开发文档 (.monkeycode/docs/)
     - 创建 INDEX.md（项目概述）
     - 创建 ARCHITECTURE.md（架构文档）
     - 创建 INTERFACES.md（接口定义汇总）
     - 创建 DEVELOPER_GUIDE.md（开发者指南）

- [ ] 17.* 编写 E2E 测试
   - [ ] 17.1* 安装 Playwright 测试框架
     - 安装 @playwright/test
     - 配置 playwright.config.ts

   - [ ] 17.2* 编写 E2E 测试用例 (e2e/*.spec.ts)
     - 测试完整搜索流程
     - 测试股票详情页加载
     - 测试 AI 分析报告生成

- [ ] 18. 检查点 - 最终验证
   - 运行 lint 检查代码风格
   - 运行类型检查 (tsc --noEmit)
   - 运行所有测试
   - 启动开发服务器验证功能

- [ ] 19. 更新实施文档
   - 更新 tasklist.md 标记所有完成任务
   - 提交代码到 git 仓库
