import { ref, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { ApiResponse, FilterState, FormatChoice } from '../types'
import { fetchItems } from '../api/mockApi'

export function useSearch() {
  const route = useRoute()
  const router = useRouter()

  const filters = ref<FilterState>({
    search:   (route.query.search   as string) || '',
    category: route.query.category ? Number(route.query.category) : null,
    format: (route.query.format as string) || 'all',
    level:    (route.query.level  as 'junior' | 'middle' | 'senior' | 'all') || 'all',
    page:     Number(route.query.page) || 1,
  })

  const result  = ref<ApiResponse>({ results: null })
  const loading = ref(false)
  const error   = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      result.value = await fetchItems(filters.value)
      const page = result.value.results?.page
      if (page && page !== filters.value.page) {
        filters.value.page = page
      }
    } catch {
      error.value = 'Ошибка загрузки данных'
    } finally {
      loading.value = false
    }
  }

  watch(
    filters,
    (val) => {
      const query: Record<string, string> = {}
      if (val.search)             query.search   = val.search
      if (val.category !== null) query.category = String(val.category);
      if (val.format   !== 'all') query.format   = val.format
      if (val.level    !== 'all') query.level    = val.level
      if (val.page > 1)           query.page     = String(val.page)
      router.replace({ query })
      load()
    },
    { deep: true, immediate: true }
  )

  function setSearch(value: string)   { 
    filters.value.search = value;   
    filters.value.page = 1 
  }
  function setCategory(value: number | null) { 
    filters.value.category = value; 
    filters.value.page = 1 
  }

  function setFormat(value: string){ 
    filters.value.format = value; 
    filters.value.page = 1 
  }
  function setLevel(value: string) { 
    filters.value.level = value as any;  
    filters.value.page = 1 
  }
  function setPage(value: number) { 
    filters.value.page = value 
  }

  return {
    filters,
    items:      computed(() => result.value.results?.items ?? []),
    total:      computed(() => result.value.results?.total ?? 0),
    totalPages: computed(() => result.value.results?.totalPages ?? 1),
    loading,
    error,
    setSearch,
    setCategory,
    setFormat,
    setLevel,
    setPage,
  }
}
