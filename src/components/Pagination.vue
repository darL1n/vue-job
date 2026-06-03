<template lang="pug">
.pagination(v-if="totalPages > 1")
  button.pagination__btn(
    :disabled="page === 1"
    @click="$emit('update:page', page - 1)"
  ) ←
  button.pagination__btn(
    v-for="p in visiblePages"
    :key="p"
    :class="{ 'pagination__btn--active': p === page, 'pagination__btn--dots': p === '...' }"
    :disabled="p === '...'"
    @click="p !== '...' && $emit('update:page', +p)"
  ) {{ p }}
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  page: number
  totalPages: number
}>()

defineEmits<{
  (e: 'update:page', value: number): void
}>()
// @ts-ignore
const visiblePages = computed(() => {
  const { page, totalPages } = props
  if (totalPages <= 7) {
    let pages = []
    for (let i = 1; i <= totalPages; i++) pages.push(i)
    return pages
  }

  let pages: (number | string)[] = [1]
  if (page > 3) pages.push('...')
  for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
    pages.push(i)
  }
  if (page < totalPages - 2) pages.push('...')
  pages.push(totalPages)
  return pages
})
</script>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-top: 32px;
  flex-wrap: wrap;
}

.pagination__btn {
  min-width: 36px;
  height: 36px;
  padding: 0 10px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  font-size: 14px;
  cursor: pointer;
  color: #64748b;
}

.pagination__btn:hover:not(:disabled) { 
  border-color: #6366f1; 
  color: #6366f1; 
}
.pagination__btn:disabled { 
  opacity: 0.4; 
  cursor: default; 
}
.pagination__btn--active { 
  background: #6366f1; 
  border-color: #6366f1; 
  color: white !important; 
  font-weight: 600; 
}
.pagination__btn--dots { 
  border-color: transparent; 
}
</style>