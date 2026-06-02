<template>
  <div class="intraday-chart">
    <div class="chart-header">
      <h3>当日分时走势</h3>
      <div class="stats-row" v-if="stats">
        <span class="stat-item">
          <span class="stat-label">开盘:</span>
          <span class="stat-value">{{ stats.open.toFixed(2) }}</span>
        </span>
        <span class="stat-item">
          <span class="stat-label">收盘:</span>
          <span class="stat-value">{{ stats.close.toFixed(2) }}</span>
        </span>
        <span class="stat-item">
          <span class="stat-label">最高:</span>
          <span class="stat-value" :class="stats.high >= stats.open ? 'stat-up' : 'stat-down'">
            {{ stats.high.toFixed(2) }}
          </span>
        </span>
        <span class="stat-item">
          <span class="stat-label">最低:</span>
          <span class="stat-value" :class="stats.low >= stats.open ? 'stat-up' : 'stat-down'">
            {{ stats.low.toFixed(2) }}
          </span>
        </span>
      </div>
    </div>
    
    <div class="chart-container" ref="chartRef"></div>
    
    <div v-if="!loading && (!data || data.length === 0)" class="empty-state">
      <p>暂无分时数据</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import type { IntradayData, IntradayStats } from '@/types/intraday'

interface Props {
  stockCode: string
  data: IntradayData[]
  stats: IntradayStats | null
  loading: boolean
}

const props = defineProps<Props>()

const chartRef = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null

const initChart = () => {
  if (!chartRef.value) return
  
  chart = echarts.init(chartRef.value)
  
  const option = {
    tooltip: {
      trigger: 'axis',
      formatter: (params: any) => {
        const time = params[0].axisValue
        const priceData = params[0]
        const volumeData = params[1]
        return `
          <div style="font-weight:600;margin-bottom:8px">${time}</div>
          <div>价格：${priceData.value.toFixed(2)}</div>
          <div>成交量：${volumeData.value}</div>
        `
      }
    },
    grid: [
      {
        left: '5%',
        right: '5%',
        top: '10%',
        height: '65%'
      },
      {
        left: '5%',
        right: '5%',
        top: '80%',
        height: '15%'
      }
    ],
    xAxis: [
      {
        type: 'category',
        data: props.data.map(d => d.time),
        gridIndex: 0,
        axisLine: { onZero: false },
        axisTick: { show: false },
        axisLabel: {
          color: '#909399',
          formatter: (value: string) => {
            const hour = parseInt(value.split(':')[0])
            const minute = parseInt(value.split(':')[1])
            if (minute === 0) {
              return `${hour}:00`
            } else if (minute === 30) {
              return `${hour}:30`
            }
            return ''
          }
        }
      },
      {
        type: 'category',
        data: props.data.map(d => d.time),
        gridIndex: 1,
        axisLine: { onZero: false },
        axisTick: { show: false },
        axisLabel: { show: false }
      }
    ],
    yAxis: [
      {
        type: 'value',
        gridIndex: 0,
        scale: true,
        splitLine: {
          lineStyle: {
            color: '#f0f0f0',
            type: 'dashed'
          }
        },
        axisLabel: {
          color: '#909399',
          formatter: (value: number) => value.toFixed(2)
        }
      },
      {
        type: 'value',
        gridIndex: 1,
        splitLine: { show: false },
        axisLabel: { show: false }
      }
    ],
    series: [
      {
        name: '价格',
        type: 'line',
        data: props.data.map(d => d.price),
        xAxisIndex: 0,
        yAxisIndex: 0,
        smooth: true,
        symbol: 'none',
        lineStyle: {
          color: props.stats && props.stats.close >= props.stats.open ? '#e74c3c' : '#27ae60',
          width: 1.5
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: props.stats && props.stats.close >= props.stats.open 
                ? 'rgba(231, 76, 60, 0.3)' 
                : 'rgba(39, 174, 96, 0.3)'
            },
            {
              offset: 1,
              color: 'rgba(255, 255, 255, 0)'
            }
          ])
        }
      },
      {
        name: '成交量',
        type: 'bar',
        data: props.data.map(d => d.volume),
        xAxisIndex: 1,
        yAxisIndex: 1,
        itemStyle: {
          color: (params: any) => {
            const time = props.data[params.dataIndex]?.time
            const isMorning = time && (parseInt(time.split(':')[0]) < 12)
            return isMorning ? 'rgba(231, 76, 60, 0.5)' : 'rgba(39, 174, 96, 0.5)'
          }
        }
      }
    ]
  }
  
  chart.setOption(option)
}

watch(() => props.data, (newData) => {
  if (newData && newData.length > 0 && chart) {
    const option: any = {
      xAxis: [
        { data: newData.map(d => d.time) },
        { data: newData.map(d => d.time) }
      ],
      series: [
        {
          data: newData.map(d => d.price),
          lineStyle: {
            color: props.stats && props.stats.close >= props.stats.open ? '#e74c3c' : '#27ae60'
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: props.stats && props.stats.close >= props.stats.open 
                  ? 'rgba(231, 76, 60, 0.3)' 
                  : 'rgba(39, 174, 96, 0.3)'
              },
              {
                offset: 1,
                color: 'rgba(255, 255, 255, 0)'
              }
            ])
          }
        },
        { data: newData.map(d => d.volume) }
      ]
    }
    chart.setOption(option, { notMerge: true })
    
    setTimeout(() => {
      if (chart) {
        chart.resize()
      }
    }, 100)
  }
}, { deep: true })

watch(() => chartRef.value, () => {
  if (chartRef.value && !chart) {
    initChart()
  }
})

onMounted(() => {
  if (chartRef.value) {
    initChart()
  }
  
  const handleResize = () => {
    if (chart) {
      chart.resize()
    }
  }
  
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (chart) {
    chart.dispose()
    chart = null
  }
})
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
  margin-bottom: 12px;
}

.stats-row {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stat-label {
  font-size: 13px;
  color: #909399;
}

.stat-value {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}

.stat-up {
  color: #e74c3c;
}

.stat-down {
  color: #27ae60;
}

.chart-container {
  height: 400px;
  width: 100%;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #909399;
}
</style>
