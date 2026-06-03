<template lang="pug">
.search-page
  h1.search-page__title Вакансии
  SearchForm(
  :search="search.filters.value.search"
    :category="search.filters.value.category"
    :format="search.filters.value.format"
    :level="search.filters.value.level"
    @update:search="search.setSearch"
    @update:category="search.setCategory"
    @update:format="search.setFormat"
    @update:level="search.setLevel"
  )

  ItemList(
    :items="search.items.value"
    :total="search.total.value"
    :loading="search.loading.value"
    :error="search.error.value"
  )
  
  Pagination(
    :page="search.filters.value.page"
    :total-pages="search.totalPages.value"
    @update:page="search.setPage"
  )
</template>

<script setup lang="ts">
import SearchForm from '../components/SearchForm.vue';
import ItemList from '../components/ItemList.vue';
import Pagination from '../components/Pagination.vue';
import { useSearch } from '../composables/useSearch';

const search = useSearch();
</script>


<style scoped>
.search-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 16px;
}
.search-page__title {
  font-size: 28px;
  font-weight: 800;
  color: #1e293b;
  margin-bottom: 24px;
}
</style>