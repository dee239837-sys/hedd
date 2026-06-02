# Requirements Document

## Introduction

本需求文档描述了一个 A 股股票分析 Web 应用的核心功能。该应用允许用户搜索 A 股股票，查看当日分时走势图、技术指标面板、近 5 日历史走势，并提供 AI 综合分析报告。

## Glossary

- **系统**: A 股股票分析 Web 应用
- **A 股**: 在中国大陆证券交易所（上海证券交易所、深圳证券交易所）上市的人民币普通股票
- **股票代码**: 6 位数字代码，如 600519（贵州茅台）
- **分时走势图**: 展示交易日内每分钟价格变化和成交量的图表
- **技术指标**: 基于历史价格和成交量计算的辅助分析数据，包括 MA 均线、RSI、MACD 等
- **K 线**: 蜡烛图，展示指定时间段内的开盘价、收盘价、最高价、最低价
- **AI 综合分析**: 使用 Gemini 2.5 Pro 模型生成的结构化分析报告

## Requirements

### 1. 股票搜索功能

**User Story:** AS 投资者，I want 搜索 A 股股票代码或名称，so that 快速定位目标股票并查看其行情数据

#### Acceptance Criteria

1. WHEN 用户输入股票代码或名称时，系统 SHALL 实时展示搜索建议列表
2. WHEN 用户点击搜索建议或按下回车键时，系统 SHALL 加载并展示该股票的详情页面
3. WHILE 用户输入关键词时，系统 SHALL 在 500ms 内更新搜索建议
4. IF 输入无效或未匹配任何股票，系统 SHALL 显示"未找到相关股票"提示

### 2. 当日分时走势图

**User Story:** AS 投资者，I want 查看股票当日的分时价格和成交量变化，so that 了解当日走势和交易热度

#### Acceptance Criteria

1. WHEN 用户打开股票详情页时，系统 SHALL 展示当日分时价格曲线图
2. WHEN 用户查看分时图时，系统 SHALL 在图表下方展示成交量柱状图
3. WHEN 用户查看分时图时，系统 SHALL 在图表上方展示开盘价、收盘价、最高价、最低价、涨跌幅数据
4. WHILE 处于交易时段内，系统 SHALL 每 3 分钟自动更新分时数据
5. IF 当日无交易数据，系统 SHALL 显示"今日无交易"提示

### 3. 技术指标面板

**User Story:** AS 投资者，I want 查看 MA5/MA10/MA20 均线、RSI、MACD 等技术指标，so that 辅助判断当日走势强弱

#### Acceptance Criteria

1. WHEN 用户查看股票详情页时，系统 SHALL 展示 MA5、MA10、MA20 三条均线数值
2. WHEN 用户查看股票详情页时，系统 SHALL 展示 RSI(14) 指标数值及超买超卖状态
3. WHEN 用户查看股票详情页时，系统 SHALL 展示 MACD 指标的 DIF、DEA、MACD 柱数值
4. WHILE 技术指标数据加载时，系统 SHALL 显示 loading 状态
5. IF 技术指标计算失败，系统 SHALL 显示"指标暂不可用"提示

### 4. 近 5 日历史走势

**User Story:** AS 投资者，I want 查看近 5 个交易日的 K 线数据，so that 了解近期趋势背景

#### Acceptance Criteria

1. WHEN 用户查看股票详情页时，系统 SHALL 展示近 5 个交易日的日 K 线图
2. WHEN 用户查看 K 线图时，系统 SHALL 在每根 K 线上展示开盘价、收盘价、最高价、最低价
3. WHEN 用户查看 K 线图时，系统 SHALL 在 K 线图下方展示对应的成交量
4. WHILE 用户悬停在 K 线上时，系统 SHALL 展示该日的详细数据（日期、涨跌额、涨跌幅、换手率等）
5. IF 近 5 日数据不完整，系统 SHALL 展示可获取的最大交易日数量的数据

### 5. AI 综合分析报告

**User Story:** AS 投资者，I want 获取 AI 生成的综合分析报告，so that 获得专业的走势判断和操作建议

#### Acceptance Criteria

1. WHEN 用户点击"AI 分析"按钮时，系统 SHALL 调用 Gemini 2.5 Pro 模型生成分析报告
2. WHEN AI 分析报告生成完成时，系统 SHALL 展示走势判断（看涨/看跌/震荡）
3. WHEN AI 分析报告展示时，系统 SHALL 展示关键支撑位和阻力位价格
4. WHEN AI 分析报告展示时，系统 SHALL 展示操作建议（买入/持有/卖出/观望）
5. WHEN AI 分析报告展示时，系统 SHALL 展示风险提示信息
6. WHILE AI 分析报告生成中，系统 SHALL 显示 loading 状态和预计等待时间
7. IF AI 分析报告生成失败，系统 SHALL 显示"分析暂不可用，请稍后重试"提示并提供重试按钮

### 6. 数据实时性

**User Story:** AS 投资者，I want 获取最新的股票行情数据，so that 做出及时的投资决策

#### Acceptance Criteria

1. WHEN 页面加载时，系统 SHALL 自动获取最新的股票行情数据
2. WHILE 处于交易时段内（9:30-11:30, 13:00-15:00），系统 SHALL 每 3 分钟自动刷新数据
3. WHEN 用户手动点击刷新按钮时，系统 SHALL 立即更新所有数据
4. WHEN 数据更新时，系统 SHALL 显示最后更新时间戳

## 非功能需求

### 性能要求

1. 股票搜索响应时间 SHALL 小于 500ms
2. 页面加载时间 SHALL 小于 3 秒
3. 图表渲染时间 SHALL 小于 1 秒

### 可用性要求

1. 系统 SHALL 支持主流浏览器（Chrome、Firefox、Safari、Edge）
2. 系统 SHALL 适配桌面端和移动端屏幕

### 数据准确性

1. 股票行情数据 SHALL 来源于可靠的金融数据 API
2. 技术指标计算 SHALL 符合行业标准算法
