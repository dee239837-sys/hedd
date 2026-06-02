<template>
  <div class="history-chart">
    <h3 class="chart-title">近 5 日走势</h3>
    
    <div class="chart-container" ref="chartRef"></div>
    
    <div v-if="!loading && (!data || data.length === 0)" class="empty-state">
      <p>暂无 K 线数据</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import type { DailyKLine } from '@/types/kline'

interface Props {
  stockCode: string
  data: DailyKLine[]
  loading: boolean
}

const props = defineProps<Props>()

const chartRef = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null

const initChart = () => {
  if (!chartRef.value || props.data.length === 0) return
  
  chart = echarts.init(chartRef.value)
  
  const dates = props.data.map(d => d.date)
  const candleData = props.data.map(d => [d.open, d.close, d.low, d.high])
  const volumes = props.data.map((d, i) => [i, d.volume, d.close >= d.open ? 1 : -1])

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross'
      },
      formatter: (params: any) => {
        const idx = params[0].dataIndex
        const kline = props.data[idx]
        if (!kline) return ''
        
        return `
          <div style="font-weight:600;margin-bottom:8px">${kline.date}</div>
          <div>开盘：${kline.open.toFixed(2)}</div>
          <div>收盘：${kline.close.toFixed(2)}</div>
          <div>最高：${kline.high.toFixed(2)}</div>
          <div>最低：${kline.low.toFixed(2)}</div>
          <div>成交量：${kline.volume}</div>
          <div>涨跌幅：${kline.changePercent > 0 ? '+' : ''}${kline.changePercent.toFixed(2)}%</div>
        `
      }
    },
    axisPointer: {
      link: { xAxisIndex: 'all' }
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
        data: dates,
        gridIndex: 0,
        axisLine: { onZero: false },
        axisTick: { show: false },
        axisLabel: {
          color: '#909399',
          formatter: (value: string) => {
            const parts = value.split('-')
            return `${parts[1]}/${parts[2]}`
          }
        }
      },
      {
        type: 'category',
        data: dates,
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
    dataZoom: [
      {
        type: 'inside',
        xAxisIndex: [0, 1],
        start: 0,
        end: 100
      }
    ],
    series: [
      {
        name: 'K 线',
        type: 'candlestick',
        data: candleData,
        xAxisIndex: 0,
        yAxisIndex: 0,
        itemStyle: {
          color: '#e74c3c',
          color0: '#27ae60',
          borderColor: '#e74c3c',
          borderColor0: '#27ae60'
        }
      },
      {
        name: '成交量',
        type: 'bar',
        xAxisIndex: 1,
        yAxisIndex: 1,
        data: volumes,
        itemStyle: {
          color: (params: any) => {
            return params.value[2] > 0 ? 'rgba(231, 76, 60, 0.7)' : 'rgba(39, 174, 96, 0.7)'
          }
        }
      }
    ]
  }
  
  chart.setOption(option)
}

watch(() => props.data, (newData) => {
  if (newData && newData.length > 0 && chart) {
    const dates = newData.map(d => d.date)
    const candleData = newData.map(d => [d.open, d.close, d.low, d.high])
    const volumes = newData.map((d, i) => [i, d.volume, d.close >= d.open ? 1 : -1])
    
    const option: any = {
      xAxis: [
        { data: dates },
        { data: dates }
      ],
      series: [
        { data: candleData },
        { data: volumes }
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

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #909399;
}
</style>
