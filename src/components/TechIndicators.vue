<template>
  <div class="tech-indicators">
    <h3 class="indicators-title">技术指标</h3>
    <div class="indicators-grid">
      <div class="indicator-card">
        <div class="indicator-label">MA5</div>
        <div class="indicator-value">--</div>
      </div>
      <div class="indicator-card">
        <div class="indicator-label">MA10</div>
        <div class="indicator-value">--</div>
      </div>
      <div class="indicator-card">
        <div class="indicator-label">MA20</div>
        <div class="indicator-value">--</div>
      </div>
      <div class="indicator-card">
        <div class="indicator-label">RSI</div>
        <div class="indicator-value">--</div>
      </div>
      <div class="indicator-card full-width">
        <div class="indicator-label">MACD</div>
        <div class="indicator-value">--</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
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
</style>
