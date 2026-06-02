<template>
  <div class="intraday-chart">
    <div class="chart-header">
      <h3>当日分时走势</h3>
    </div>
    <div class="chart-container" ref="chartRef"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const chartRef = ref<HTMLElement | null>(null)
</script>

<style scoped>
.intraday-chart {
  width: 100%;
}

.chart-header {
  margin-bottom: 16px;
}

.chart-header h3 {
  font-size: 18px;
  color: #303133;
}

.chart-container {
  height: 400px;
  width: 100%;
}
</style>
