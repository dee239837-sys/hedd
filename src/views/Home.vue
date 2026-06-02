<template>
  <div class="home-container">
    <div class="home-content">
      <h1 class="title">A 股股票分析</h1>
      <p class="subtitle">输入股票代码或名称，查看实时行情和 AI 分析报告</p>
      
      <div class="search-section">
        <StockSearch @select="handleStockSelect" />
      </div>

      <div class="features">
        <div class="feature-card">
          <div class="feature-icon">📈</div>
          <h3>当日分时走势</h3>
          <p>实时展示价格和成交量变化</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📊</div>
          <h3>技术指标面板</h3>
          <p>MA/RSI/MACD 多维度分析</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📉</div>
          <h3>近 5 日历史走势</h3>
          <p>K 线图展示近期趋势</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🤖</div>
          <h3>AI 综合分析</h3>
          <p>Gemini AI 专业分析报告</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import StockSearch from '@/components/StockSearch.vue'

const router = useRouter()

const handleStockSelect = (stock: { code: string }) => {
  router.push(`/stock/${stock.code}`)
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.home-content {
  max-width: 800px;
  width: 100%;
  text-align: center;
}

.title {
  font-size: 36px;
  font-weight: 700;
  color: #303133;
  margin-bottom: 16px;
}

.subtitle {
  font-size: 16px;
  color: #606266;
  margin-bottom: 48px;
}

.search-section {
  margin-bottom: 64px;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  margin-top: 48px;
}

.feature-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 40px;
  margin-bottom: 16px;
}

.feature-card h3 {
  font-size: 18px;
  color: #303133;
  margin-bottom: 8px;
}

.feature-card p {
  font-size: 14px;
  color: #909399;
}
</style>
