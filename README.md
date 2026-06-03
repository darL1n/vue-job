# SPA для поиска вакансий с фильтрацией и пагинацией.  

src/
  api/            -- mockApi.ts - эмуляция запроса
  components/     -- SearchForm, ItemList, Pagination, ItemCard
  composables/    -- useSearch (основная логика + фильтры), простенький useDebounce
  mock/           -- data.ts - моковые данные
  pages/          -- страница HomePage.vue (router-view импортирует в app.vue по "/")
  types/          -- index.ts - интерфейсы + типы
  router/         -- по дефолту
  main.ts         -- по дефолту

  Базовая вёрстка без мобилки


# SPA на Vue 3 + TypeScript + Pug с фильтрацией, пагинацией и поиском.


## Структура

```
src/
  api/            – mockApi.ts (имитация бэка с задержкой)
  components/     – SearchForm, ItemList, Pagination, ItemCard
  composables/    – useSearch (фильтры + URL), (+ простенький useDebounce)
  mock/           – data.ts (моковые вакансии, категории, форматы)
  pages/          – HomePage.vue (главная страница)
  types/          – index.ts (типы и интерфейсы)
  router/         – роутер по дефолту
  main.ts         – тоже по дефолту
```


## Что не сделанно

- адаптив под мобилки (только базовая вёрстка)
- pinia - не указанно было
- тесты – не указанно, но проверил всё в ручную.

## С какими проблемами столкнулся

- Pug сам не распаковывает ref через объект (ранее не рабоал с pug) пришлось гуглить линты и настраивать 
- Сделал через script setup, не указанно было что нельзя



