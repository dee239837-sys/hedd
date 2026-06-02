<template>
  <div class="history-chart">
    <h3 class="chart-title">近 5 日走势</h3>
    <div class="chart-container" ref="chartRef"></div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const chartRef = ref<HTMLElement | null>(null)
</script>

<style scoped>
.history-chart {
  width: 100%;
}

.chart-title {
  font-size: 18px;
  color: #303133;
  margin-bottom: 16px;
}

.chart-container {
  height: 350px;
  width: 100%;
}
</style>
