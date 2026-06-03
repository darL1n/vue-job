<template lang="pug">
.search-form
  .search-form__input-wrap
    span.search-form__icon 🔍
    input.search-form__input(
      type="text"
      placeholder="Поиск по вакансиям..."
      :value="search"
      @input="onSearchInput"
    )
    button.search-form__clear(
      v-if="search"
      @click="$emit('update:search', '')"
    ) ✕

  .search-form__filters
    .search-form__group
      span.search-form__label Категория
      .search-form__chips
        button.search-form__chip(
          v-for="cat in categories"
          :key="cat.id"
          :class="{ 'search-form__chip--active': category === cat.id }"
          @click="$emit('update:category', cat.id === 0 ? null : cat.id)"
        ) {{ cat.name === 'all' ? 'Все' : cat.name }}

    .search-form__group
      span.search-form__label Формат
      .search-form__chips
        button.search-form__chip(
          v-for="fmt in formats"
          :key="fmt.value"
          :class="{ 'search-form__chip--active': format === fmt.value }"
          @click="$emit('update:format', fmt.value)"
        ) {{ fmt.label }}

    .search-form__group
      span.search-form__label Уровень
      .search-form__chips
        button.search-form__chip(
          v-for="lvl in levels"
          :key="lvl.value"
          :class="{ 'search-form__chip--active': level === lvl.value }"
          @click="$emit('update:level', lvl.value)"
        ) {{ lvl.label }}
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { CATEGORIES, FORMATS, LEVELS } from '../mock/data'
import { useDebounce } from '../composables/useDebounce';

const props = defineProps<{
  search: string
  category: number | null
  format: string
  level: string
}>()

const emit = defineEmits<{
  (e: 'update:search', value: string): void
  (e: 'update:category', value: number | null): void
  (e: 'update:format', value: string): void
  (e: 'update:level', value: string): void
}>()

const categories = CATEGORIES
const formats = FORMATS
const levels = LEVELS

const searchInput = ref(props.search)
const debouncedSearch = useDebounce(searchInput, 300)


watch(debouncedSearch, (val) => emit('update:search', val))

watch(() => props.search, (newVal) => {
  if (newVal !== searchInput.value) {
    searchInput.value = newVal
  }
})

function onSearchInput(e: Event) {
  const value = (e.target as HTMLInputElement).value
  searchInput.value = value
}

function clearSearch() {
  searchInput.value = ''
}
</script>



<style scoped>
.search-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 28px;
  padding: 20px;
  background: white;
  border-radius: 14px;
  border: 1px solid #e2e8f0;
}

.search-form__input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.search-form__icon {
  position: absolute;
  left: 12px;
  pointer-events: none;
}

.search-form__input {
  width: 100%;
  padding: 10px 36px 10px 36px;
  border: 2px solid #e4d6d6;
  border-radius: 10px;
  font-size: 15px;
  outline: none;
}

.search-form__input:focus { border-color: #9e9999; }

.search-form__clear {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  cursor: pointer;
  color: #94a3b8;
  font-size: 14px;
}

.search-form__filters {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.search-form__group {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.search-form__label {
  font-size: 12px;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  min-width: 80px;
}

.search-form__chips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.search-form__chip {
  padding: 5px 12px;
  border: 1.5px solid #e2e8f0;
  border-radius: 20px;
  background: white;
  font-size: 13px;
  cursor: pointer;
  color: #64748b;
  text-transform: capitalize;
}

.search-form__chip:hover { 
  border-color: #e2e8f0; 
  color: #db5442; 
}

.search-form__chip--active {
  background: #6366f1;
  border-color: #e2e8f0;
  color: white;
}
</style>