<template lang="pug">
.vacancy-card
  .vacancy-card__header
    .vacancy-card__badges
      span.vacancy-card__badge.vacancy-card__badge--category {{ item.category.name }}
      span.vacancy-card__badge(:class="`vacancy-card__badge--${item.format}`") {{ formatLabel(item.format) }}
      span.vacancy-card__level(:class="`vacancy-card__level--${item.level}`") {{ item.level }}
    .vacancy-card__salary {{ item.salary }}

  h3.vacancy-card__title {{ item.title }}
  p.vacancy-card__company {{ item.company.name }}
  p.vacancy-card__desc(v-if="item.description") {{ item.description }}
</template>

<script setup lang="ts">
import type { Item } from '../types'

defineProps<{
  item: Item
}>()

const formatMap: Record<string, string> = {
  remote: 'Удалёнка',
  office: 'Офис',
  hybrid: 'Гибрид',
}

// @ts-ignore
function formatLabel(format: string) {
  return formatMap[format] || format
}
</script>

<style scoped>
.vacancy-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  border: 1px solid #dfdfdf;
}

.vacancy-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.vacancy-card__badges {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.vacancy-card__badge {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 30px;
  background: #f1f5f9;
  color: #334155;
}

.vacancy-card__badge--category {
  background: #f1f5f9;
  color: #1e293b;
}

.vacancy-card__badge--remote {
  background: #e6f7ec;
  color: #2b6e3b;
}
.vacancy-card__badge--office {
  background: #fff0db;
  color: #b45309;
}
.vacancy-card__badge--hybrid {
  background: #e0f2fe;
  color: #0369a1;
}

.vacancy-card__level {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 30px;
  background: #f1f5f9;
  color: #475569;
}

.vacancy-card__level--junior,
.vacancy-card__level--middle,
.vacancy-card__level--senior {
  background: #f1f5f9;
  color: #475569;
}


.vacancy-card__salary {
  font-size: 16px;
  font-weight: 600;
  color: #0f172a;
  white-space: nowrap;
}

.vacancy-card__title {
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
}

.vacancy-card__company {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

.vacancy-card__desc {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}
</style>