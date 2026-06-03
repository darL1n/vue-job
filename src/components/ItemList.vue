<template lang="pug">
.item-list
  .item-list__loading(v-if="loading")
    .item-list__spinner

  .item-list__error(v-else-if="error")
    p ⚠️ {{ error }}

  .item-list__empty(v-else-if="!items.length")
    p 🔍 Вакансии не найдены

  template(v-else)
    .item-list__count Найдено вакансий: {{ total }}
    .item-list__grid
      ItemCard(v-for="item in items" :key="item.id" :item="item")
</template>

<script setup lang="ts">
import type { Item } from '../types'
// @ts-ignore
import ItemCard from './ItemCard.vue'

defineProps<{
  items: Item[]
  total: number
  loading?: boolean
  error?: string | null
}>()
</script>

<style scoped>
.item-list__loading,
.item-list__error,
.item-list__empty {
  text-align: center;
  padding: 48px 0;
  color: #94a3b8;
}

.item-list__spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e2e8f0;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  margin: 0 auto 12px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.item-list__count {
  font-size: 13px;
  color: #94a3b8;
  margin-bottom: 16px;
}

.item-list__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 20px;
}
</style>