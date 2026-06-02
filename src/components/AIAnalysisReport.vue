<template>
  <div class="ai-analysis">
    <div class="analysis-header">
      <h3 class="analysis-title">AI 综合分析报告</h3>
      <el-button 
        type="primary" 
        @click="handleAnalyze"
        :loading="analyzing"
        :disabled="!canAnalyze"
      >
        生成分析
      </el-button>
    </div>

    <div v-if="analyzing" class="analyzing-state">
      <el-skeleton :rows="6" animated />
    </div>

    <div v-else-if="analysisResult" class="analysis-content">
      <div class="trend-section">
        <div class="trend-label">趋势判断</div>
        <div class="trend-badge" :class="analysisResult.trend">
          {{ trendText }}
        </div>
      </div>

      <div class="levels-section">
        <div class="levels-grid">
          <div class="level-item support">
            <div class="level-label">支撑位</div>
            <div class="level-values">
              <span v-for="(level, idx) in analysisResult.supportLevels" :key="idx" class="level-value">
                {{ level.toFixed(2) }}
              </span>
            </div>
          </div>
          <div class="level-item resistance">
            <div class="level-label">阻力位</div>
            <div class="level-values">
              <span v-for="(level, idx) in analysisResult.resistanceLevels" :key="idx" class="level-value">
                {{ level.toFixed(2) }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="recommendation-section">
        <div class="recommendation-label">操作建议</div>
        <div class="recommendation-badge" :class="analysisResult.recommendation">
          {{ recommendationText }}
        </div>
      </div>

      <div class="reasoning-section">
        <div class="section-title">分析理由</div>
        <p class="reasoning-text">{{ analysisResult.reasoning }}</p>
      </div>

      <div v-if="analysisResult.riskWarnings && analysisResult.riskWarnings.length > 0" class="risk-section">
        <div class="section-title">
          <el-icon><Warning /></el-icon>
          风险提示
        </div>
        <ul class="risk-list">
          <li v-for="(warning, idx) in analysisResult.riskWarnings" :key="idx" class="risk-item">
            {{ warning }}
          </li>
        </ul>
      </div>

      <div class="update-time">
        生成时间：{{ formatTime(analysisResult.generatedAt) }}
      </div>
    </div>

    <div v-else class="empty-state">
      <el-empty :image-size="100" description="点击"生成分析"按钮获取 AI 研究报告" />
    </div>

    <div v-if="error" class="error-state">
      <el-alert
        :title="error"
        type="error"
        show-icon
        closable
      >
        <template #default>
          <el-button type="primary" size="small" @click="handleAnalyze" style="margin-top: 12px;">
            重试
          </el-button>
        </template>
      </el-alert>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Warning } from '@element-plus/icons-vue'
import { useStockStore } from '@/stores/stockStore'

interface Emits {
  (e: 'analyze'): void
}

const emit = defineEmits<Emits>()
const store = useStockStore()

const analyzing = ref(false)
const error = ref<string | null>(null)

const analysisResult = computed(() => store.aiAnalysis)

const canAnalyze = computed(() => {
  return store.hasSelectedStock && 
         store.techIndicators !== null && 
         store.intradayStats !== null
})

const trendText = computed(() => {
  if (!analysisResult.value) return ''
  const map = { bullish: '看涨', bearish: '看跌', neutral: '震荡' }
  return map[analysisResult.value.trend]
})

const recommendationText = computed(() => {
  if (!analysisResult.value) return ''
  const map = { 
    buy: '买入', 
    hold: '持有', 
    sell: '卖出', 
    wait: '观望' 
  }
  return map[analysisResult.value.recommendation]
})

const formatTime = (isoString: string) => {
  const date = new Date(isoString)
  return date.toLocaleString('zh-CN')
}

const handleAnalyze = async () => {
  if (!canAnalyze.value) {
    error.value = '数据不完整，无法生成分析'
    return
  }

  analyzing.value = true
  error.value = null
  emit('analyze')
}

watch(() => store.aiAnalysis, () => {
  analyzing.value = false
})

watch(() => store.loading, (newLoading) => {
  if (newLoading) {
    analyzing.value = true
  }
})
</script>

<style scoped>
.ai-analysis {
  width: 100%;
}

.analysis-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.analysis-title {
  font-size: 18px;
  color: #303133;
}

.analyzing-state {
  padding: 16px 0;
}

.analysis-content {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 20px;
  color: #fff;
}

.trend-section {
  text-align: center;
  margin-bottom: 20px;
}

.trend-label {
  font-size: 13px;
  opacity: 0.9;
  margin-bottom: 8px;
}

.trend-badge {
  display: inline-block;
  padding: 10px 32px;
  border-radius: 24px;
  font-weight: 700;
  font-size: 18px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}

.levels-section {
  margin-bottom: 20px;
}

.levels-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.level-item {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  padding: 12px;
  text-align: center;
}

.level-label {
  font-size: 12px;
  opacity: 0.8;
  margin-bottom: 8px;
}

.level-values {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.level-value {
  background: rgba(255, 255, 255, 0.2);
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
}

.recommendation-section {
  text-align: center;
  margin-bottom: 20px;
}

.recommendation-label {
  font-size: 13px;
  opacity: 0.9;
  margin-bottom: 8px;
}

.recommendation-badge {
  display: inline-block;
  padding: 8px 24px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 16px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}

.recommendation-badge.buy {
  background: rgba(39, 174, 96, 0.8);
}

.recommendation-badge.sell {
  background: rgba(231, 76, 60, 0.8);
}

.recommendation-badge.hold {
  background: rgba(241, 196, 15, 0.8);
}

.recommendation-badge.wait {
  background: rgba(52, 152, 219, 0.8);
}

.reasoning-section {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.reasoning-text {
  font-size: 14px;
  line-height: 1.8;
  opacity: 0.95;
}

.risk-section {
  background: rgba(255, 87, 87, 0.15);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}

.risk-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.risk-item {
  font-size: 13px;
  line-height: 1.8;
  opacity: 0.9;
  margin-bottom: 4px;
}

.risk-item::before {
  content: '⚠ ';
}

.update-time {
  font-size: 12px;
  opacity: 0.7;
  text-align: right;
}

.empty-state {
  padding: 40px 20px;
}

.error-state {
  margin-top: 16px;
}
</style>
