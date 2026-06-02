# 开发者指南

## 快速开始

### 环境要求

- Node.js >= 18
- npm >= 9

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 开发规范

### 代码风格

- 使用 TypeScript 严格模式
- 组件使用 `<script setup lang="ts">` 语法
- 遵循 Vue 3 Composition API 最佳实践
- 遵循 Element Plus 组件使用规范

### 命名规范

| 类型 | 规范 | 示例 |
|------|------|------|
| 组件文件 | PascalCase.vue | `StockSearch.vue` |
| 组件名 | PascalCase | `<StockSearch />` |
| 类型接口 | PascalCase | `StockInfo` |
| 变量/函数 | camelCase | `fetchStockData` |
| 常量 | UPPER_SNAKE_CASE | `API_BASE_URL` |
| 文件路径 | 小写 + 连字符 | `src/components/stock-search.vue` |

### 目录组织

遵循功能模块化原则：

- **api/** - API 服务层，按功能模块划分文件
- **components/** - 可复用组件，按功能命名
- **types/** - TypeScript 类型，按业务领域划分
- **views/** - 页面级组件
- **stores/** - Pinia 状态管理
- **utils/** - 纯函数工具

## Git 工作流

### 分支命名

格式：`YYMMDD-{type}-description`

示例：
- `260602-feat-a-stock-analysis` - 新功能
- `260602-fix-search-bug` - Bug 修复
- `260602-refactor-components` - 重构

### 提交信息规范

格式：`type: description`

类型说明：
- `feat` - 新功能
- `fix` - Bug 修复
- `refactor` - 重构
- `docs` - 文档更新
- `style` - 代码格式
- `test` - 测试相关
- `chore` - 构建/工具链

示例：
```bash
git commit -m "feat: 实现股票搜索组件
- 支持代码/名称搜索
- 实现 500ms 防抖
- 支持键盘导航"
```

## 测试指南

### 运行测试

```bash
npm test
```

### 运行带 UI 的测试

```bash
npm run test:ui
```

### 运行 E2E 测试

```bash
npm run test:e2e
```

### 编写单元测试

测试文件放在组件同级目录的 `__tests__` 子目录：

```typescript
// src/components/__tests__/StockSearch.test.ts
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StockSearch from '../StockSearch.vue'

describe('StockSearch', () => {
  it('renders correctly', () => {
    const wrapper = mount(StockSearch)
    expect(wrapper.exists()).toBe(true)
  })
})
```

### 编写属性测试

```typescript
import { describe, it, expect } from 'vitest'
import { calculateMA } from '@/utils/indicators'

describe('calculateMA', () => {
  it('calculates correct MA value', () => {
    const data = [10, 20, 30, 40, 50]
    expect(calculateMA(data, 3)).toBe(40)
  })

  it('handles empty data', () => {
    expect(calculateMA([], 5)).toBe(0)
  })

  it('handles data shorter than period', () => {
    expect(calculateMA([10, 20], 5)).toBe(15)
  })
})
```

## 组件开发指南

### 组件模板

```vue
<template>
  <div class="component-name">
    <!-- 组件内容 -->
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { ComponentProps } from '@/types'

// Props
interface Props {
  title?: string
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  loading: false
})

// Emits
interface Emits {
  (e: 'update', value: string): void
  (e: 'error', error: Error): void
}

const emit = defineEmits<Emits>()

// 组件逻辑
</script>

<style scoped>
.component-name {
  /* 样式 */
}
</style>
```

### Props 定义最佳实践

1. 总是定义 TypeScript 接口
2. 使用 `withDefaults` 设置默认值
3. 避免使用 `any` 类型
4. 复杂类型定义在 `types/` 目录

### Events 定义最佳实践

1. 使用 TypeScript 接口定义 emits
2. 事件名使用 kebab-case
3. 事件参数明确类型

## 状态管理指南

### 创建 Store

```typescript
// src/stores/stockStore.ts
import { defineStore } from 'pinia'

interface StockState {
  currentCode: string | null
  loading: boolean
  error: string | null
}

export const useStockStore = defineStore('stock', {
  state: (): StockState => ({
    currentCode: null,
    loading: false,
    error: null
  }),
  
  getters: {
    hasSelectedStock: (state) => state.currentCode !== null
  },
  
  actions: {
    async selectStock(code: string) {
      this.loading = true
      try {
        this.currentCode = code
      } catch (error) {
        this.error = '选择股票失败'
      } finally {
        this.loading = false
      }
    }
  }
})
```

### 使用 Store

```typescript
import { useStockStore } from '@/stores/stockStore'

const stockStore = useStockStore()
await stockStore.selectStock('600519')
```

## API 开发指南

### 创建 API 模块

```typescript
// src/api/stockApi.ts
import apiClient from './client'
import type { StockSuggestion } from '@/types/stock'

export async function searchStocks(keyword: string): Promise<StockSuggestion[]> {
  const response = await apiClient.get('/stocks/search', {
    params: { q: keyword }
  })
  return response.data.data || []
}
```

### 错误处理

使用 try-catch 处理 API 错误：

```typescript
try {
  const data = await searchStocks('600519')
  // 处理数据
} catch (error) {
  console.error('API 调用失败:', error)
  // 显示错误提示
}
```

## 调试技巧

### Vue DevTools

安装 [Vue DevTools](https://devtools.vuejs.org/) 扩展：
- 查看组件树
- 检查 Props 和 State
- 监控 Events
- 查看 Pinia Store

### 网络请求调试

在浏览器开发者工具中：
- Network 面板查看 API 请求
- 使用 Axios 拦截器添加日志

### 组件调试

```typescript
import { watch } from 'vue'

watch(
  () => props.data,
  (newVal) => {
    console.log('Data changed:', newVal)
  },
  { deep: true }
)
```

## 性能优化

### 组件懒加载

```typescript
const LazyComponent = defineAsyncComponent(
  () => import('@/components/HeavyComponent.vue')
)
```

### 列表虚拟化

大数据量列表使用虚拟滚动：
- 使用 `el-virtualized-list` (Element Plus)
- 或集成 `vue-virtual-scroller`

### 请求取消

切换股票时取消未完成的请求：

```typescript
import { ref, onUnmounted } from 'vue'
import axios, { CancelTokenSource } from 'axios'

let cancelSource: CancelTokenSource

onUnmounted(() => {
  if (cancelSource) {
    cancelSource.cancel()
  }
})
```

## 常见问题

### Q: 如何处理跨域请求？

开发环境通过 Vite 代理解决跨域，生产环境需要后端配置 CORS。

### Q: 如何调试 TypeScript 类型错误？

使用 `tsc --noEmit` 检查类型错误：

```bash
npx tsc --noEmit
```

### Q: 如何调试组件渲染问题？

使用 Vue DevTools 的 Components 面板检查组件 Props 和 computed 值。

### Q: 如何处理大文件上传？

使用分片上传，参考 Element Plus 的 Upload 组件。

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交变更
4. 推送到分支
5. 创建 Pull Request

确保代码符合规范并通过所有测试。
