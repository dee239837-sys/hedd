<template>
  <div class="tech-indicators">
    <h3 class="indicators-title">技术指标</h3>
    
    <div v-if="loading" class="loading-state">
      <el-skeleton :rows="5" animated />
    </div>
    
    <div v-else-if="data" class="indicators-grid">
      <div class="indicator-card">
        <div class="indicator-label">MA5</div>
        <div class="indicator-value">{{ data.ma5.toFixed(2) }}</div>
      </div>
      <div class="indicator-card">
        <div class="indicator-label">MA10</div>
        <div class="indicator-value">{{ data.ma10.toFixed(2) }}</div>
      </div>
      <div class="indicator-card">
        <div class="indicator-label">MA20</div>
        <div class="indicator-value">{{ data.ma20.toFixed(2) }}</div>
      </div>
      <div class="indicator-card">
        <div class="indicator-label">RSI</div>
        <div class="indicator-value" :class="rsiClass">
          {{ data.rsi.value.toFixed(2) }}
          <span class="rsi-status">{{ rsiStatusText }}</span>
        </div>
      </div>
      <div class="indicator-card full-width">
        <div class="indicator-label">MACD</div>
        <div class="macd-values">
          <span class="macd-item">DIF: <strong>{{ data.macd.dif.toFixed(2) }}</strong></span>
          <span class="macd-item">DEA: <strong>{{ data.macd.dea.toFixed(2) }}</strong></span>
          <span class="macd-item" :class="macdHistogramClass">
            MACD: <strong>{{ data.macd.histogram.toFixed(2) }}</strong>
          </span>
        </div>
      </div>
    </div>
    
    <div v-else class="empty-state">
      <p>暂无数据</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TechIndicatorData } from '@/types/indicators'

interface Props {
  stockCode: string
  data: TechIndicatorData | null
  loading: boolean
}

const props = defineProps<Props>()

const rsiClass = computed(() => {
  if (!props.data) return ''
  const status = props.data.rsi.status
  if (status === 'overbought') return 'value-high'
  if (status === 'oversold') return 'value-low'
  return ''
})

const rsiStatusText = computed(() => {
  if (!props.data) return ''
  const map = { overbought: '超买', oversold: '超卖', neutral: '中性' }
  return map[props.data.rsi.status]
})

const macdHistogramClass = computed(() => {
  if (!props.data) return ''
  return props.data.macd.histogram > 0 ? 'value-high' : 'value-low'
})
</script>

<style scoped>
.tech-indicators {
  width: 100%;
}

.indicators-title {
  font-size: 18px;
  color: #303133;
  margin-bottom: 16px;
}

.loading-state {
  padding: 16px 0;
}

.indicators-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.indicator-card {
  background: #f5f7fa;
  border-radius: 8px;
  padding: 12px;
  text-align: center;
}

.indicator-card.full-width {
  grid-column: span 3;
}

.indicator-label {
  font-size: 12px;
  color: #909399;
  margin-bottom: 4px;
}

.indicator-value {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
}

.value-high {
  color: #e74c3c !important;
}

.value-low {
  color: #27ae60 !important;
}

.rsi-status {
  display: block;
  font-size: 11px;
  margin-top: 2px;
}

.macd-values {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  color: #606266;
}

.macd-item {
  display: flex;
  justify-content: space-between;
}

.macd-item strong {
  font-size: 16px;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #909399;
}
</style>
