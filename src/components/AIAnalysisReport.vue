<template>
  <div class="ai-analysis">
    <div class="analysis-header">
      <h3 class="analysis-title">AI 综合分析报告</h3>
      <el-button type="primary" @click="handleAnalyze">
        生成分析
      </el-button>
    </div>
    <div class="analysis-content" v-if="analysisResult">
      <div class="trend-section">
        <div class="trend-badge" :class="analysisResult.trend">
          {{ trendText }}
        </div>
      </div>
      <div class="analysis-body">
        <p class="reasoning">{{ analysisResult.reasoning }}</p>
      </div>
    </div>
    <div class="empty-state" v-else>
      <p>点击"生成分析"按钮获取 AI 研究报告</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { AIAnalysisResult } from '@/types/analysis'

const analysisResult = ref<AIAnalysisResult | null>(null)

const trendText = computed(() => {
  if (!analysisResult.value) return ''
  const map = { bullish: '看涨', bearish: '看跌', neutral: '震荡' }
  return map[analysisResult.value.trend]
})

const handleAnalyze = async () => {
  console.log('Generating AI analysis...')
}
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

.analysis-content {
  background: #f5f7fa;
  border-radius: 8px;
  padding: 16px;
}

.trend-section {
  margin-bottom: 16px;
}

.trend-badge {
  display: inline-block;
  padding: 8px 24px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 16px;
}

.trend-badge.bullish {
  background: #f0f9eb;
  color: #67c23a;
}

.trend-badge.bearish {
  background: #fef0f0;
  color: #f56c6c;
}

.trend-badge.neutral {
  background: #ecf5ff;
  color: #409eff;
}

.analysis-body {
  padding-top: 16px;
  border-top: 1px solid #e4e7ed;
}

.reasoning {
  color: #606266;
  line-height: 1.6;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #909399;
}
</style>
