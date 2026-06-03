# SPA для поиска вакансий с фильтрацией и пагинацией.  

src/
  api/            -- mockApi.ts - эмуляция запроса
  components/     -- SearchForm, ItemList, Pagination, ItemCard
  composables/    -- useSearch (основная логика + фильтры), простенький useDebounce
  mock/           -- data.ts - моковые данные
  pages/          -- страница HomePage.vue
  types/          -- index.ts - интерфейсы + типы
  router/         -- по дефолту
  main.ts         -- по дефолту

  Базовая вёрстка без мобилки
