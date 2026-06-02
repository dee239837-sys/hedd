<template>
  <div class="stock-search">
    <el-autocomplete
      v-model="keyword"
      :fetch-suggestions="fetchSuggestions"
      placeholder="输入股票代码或名称，如 600519 或贵州茅台"
      :debounce="debounceMs"
      @select="handleSelect"
      clearable
      class="search-input"
      :loading="searchLoading"
    >
      <template #prefix>
        <el-icon><Search /></el-icon>
      </template>
      <template #default="{ item }">
        <div class="suggestion-item">
          <span class="stock-code">{{ item.code }}</span>
          <span class="stock-name">{{ item.name }}</span>
          <span class="stock-exchange">{{ item.exchange }}</span>
        </div>
      </template>
    </el-autocomplete>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import { useStockStore } from '@/stores/stockStore'

const router = useRouter()
const stockStore = useStockStore()

const keyword = ref('')
const debounceMs = 500
const searchLoading = ref(false)

const fetchSuggestions = async (queryString: string) => {
  if (!queryString.trim()) {
    return []
  }

  searchLoading.value = true
  try {
    await stockStore.searchStocksAction(queryString)
    return stockStore.suggestions
  } catch (error) {
    console.error('Search failed:', error)
    return []
  } finally {
    searchLoading.value = false
  }
}

const handleSelect = (item: any) => {
  router.push(`/stock/${item.code}`)
  keyword.value = ''
}
</script>

<style scoped>
.stock-search {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
}

.search-input {
  width: 100%;
}

.suggestion-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stock-code {
  font-weight: 600;
  color: #409eff;
  min-width: 70px;
}

.stock-name {
  flex: 1;
  color: #303133;
}

.stock-exchange {
  font-size: 12px;
  color: #909399;
  padding: 2px 8px;
  background: #f5f7fa;
  border-radius: 4px;
}
</style>
