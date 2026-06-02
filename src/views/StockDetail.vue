<template>
  <div class="stock-detail">
    <div class="detail-header">
      <div class="header-content">
        <div class="stock-info">
          <h1 class="stock-name">加载中...</h1>
          <span class="stock-code"></span>
        </div>
        <div class="price-info">
          <span class="current-price">--</span>
          <span class="change-percent"></span>
        </div>
      </div>
    </div>

    <div class="detail-content">
      <div class="main-section">
        <IntradayChart />
      </div>

      <div class="sidebar">
        <TechIndicators />
      </div>
    </div>

    <div class="history-section">
      <HistoryChart />
    </div>

    <div class="ai-section">
      <AIAnalysisReport />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import IntradayChart from '@/components/IntradayChart.vue'
import TechIndicators from '@/components/TechIndicators.vue'
import HistoryChart from '@/components/HistoryChart.vue'
import AIAnalysisReport from '@/components/AIAnalysisReport.vue'

const route = useRoute()

onMounted(() => {
  const stockCode = route.params.code as string
  console.log('Loading stock:', stockCode)
})
</script>

<style scoped>
.stock-detail {
  min-height: 100vh;
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

.detail-header {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stock-name {
  font-size: 24px;
  font-weight: 700;
  color: #303133;
  margin-bottom: 4px;
}

.stock-code {
  color: #909399;
  font-size: 14px;
}

.price-info {
  text-align: right;
}

.current-price {
  display: block;
  font-size: 36px;
  font-weight: 700;
  color: #e74c3c;
}

.change-percent {
  display: block;
  font-size: 18px;
  color: #e74c3c;
}

.detail-content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 20px;
  margin-bottom: 20px;
}

.main-section,
.sidebar,
.history-section,
.ai-section {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

@media (max-width: 1024px) {
  .detail-content {
    grid-template-columns: 1fr;
  }
}
</style>
