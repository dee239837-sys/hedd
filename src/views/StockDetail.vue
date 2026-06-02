<template>
  <div class="stock-detail">
    <div v-if="store.error" class="error-banner">
      <el-alert
        :title="store.error"
        type="error"
        show-icon
        closable
      />
    </div>

    <div class="detail-header">
      <div class="header-content">
        <div class="stock-info">
          <h1 class="stock-name">{{ stockName }}</h1>
          <span class="stock-code">{{ route.params.code }}</span>
        </div>
        <div class="price-info">
          <span class="current-price" :class="priceClass">{{ currentPrice }}</span>
          <span class="change-percent" :class="priceClass">{{ changePercent }}%</span>
          <span class="update-time">更新于：{{ updateTime }}</span>
        </div>
      </div>
    </div>

    <div class="detail-content">
      <div class="main-section">
        <IntradayChart 
          :stock-code="route.params.code as string"
          :data="store.intradayData"
          :stats="store.intradayStats"
          :loading="store.loading"
        />
      </div>

      <div class="sidebar">
        <TechIndicators 
          :stock-code="route.params.code as string"
          :data="store.techIndicators"
          :loading="store.loading"
        />
      </div>
    </div>

    <div class="history-section">
      <HistoryChart 
        :stock-code="route.params.code as string"
        :data="store.historyKLine"
        :loading="store.loading"
      />
    </div>

    <div class="ai-section">
      <AIAnalysisReport 
        :stock-code="route.params.code as string"
        @analyze="handleAIAnalyze"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useStockStore } from '@/stores/stockStore'
import IntradayChart from '@/components/IntradayChart.vue'
import TechIndicators from '@/components/TechIndicators.vue'
import HistoryChart from '@/components/HistoryChart.vue'
import AIAnalysisReport from '@/components/AIAnalysisReport.vue'

const route = useRoute()
const store = useStockStore()

const stockName = computed(() => store.currentStock?.name || '加载中...')
const currentPrice = computed(() => {
  const price = store.currentStock?.currentPrice || 0
  return price.toFixed(2)
})
const changePercent = computed(() => {
  const percent = store.currentStock?.changePercent || 0
  return (percent > 0 ? '+' : '') + percent.toFixed(2)
})
const priceClass = computed(() => {
  const change = store.currentStock?.changePercent || 0
  if (change > 0) return 'price-up'
  if (change < 0) return 'price-down'
  return ''
})
const updateTime = computed(() => store.getFormattedUpdateTime())

const handleAIAnalyze = async () => {
  await store.fetchAIAnalysisAction()
}

onMounted(() => {
  const stockCode = route.params.code as string
  store.selectStock(stockCode, '', '')
})

onUnmounted(() => {
  store.cancelPendingRequests()
})
</script>

<style scoped>
.stock-detail {
  min-height: 100vh;
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

.error-banner {
  margin-bottom: 20px;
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
}

.price-up {
  color: #e74c3c;
}

.price-down {
  color: #27ae60;
}

.change-percent {
  display: block;
  font-size: 18px;
  margin-top: 4px;
}

.update-time {
  display: block;
  font-size: 12px;
  color: #909399;
  margin-top: 8px;
}
</style>
