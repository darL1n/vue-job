import { MOCK_ITEMS } from "../mock/data";
import type { ApiResponse, FilterState } from "../types";

const PAGE_SIZE = 4

export function fetchItems(filters: FilterState): Promise<ApiResponse> {
    return new Promise((resolve) => {
        setTimeout(() => {
            let results = [...MOCK_ITEMS]
            if (filters.search.trim().length) {
                const q = filters.search.toLowerCase()
                results = results.filter((item) => 
                    item.title.toLowerCase().includes(q)
                    ||
                    item.company.name.toLowerCase().includes(q)
                    ||
                    item.category.name.toLowerCase().includes(q)
                ) 
            }
            if (filters.category != null) {
                results = results.filter((item) => item.category.id === filters.category)
            }
            if (filters.format && filters.format != 'all') {
                results = results.filter((item) => item.format === filters.format)
            }
            if (filters.level && filters.level != 'all') {
                results = results.filter((item) => item.level === filters.level)
            }

            const total = results.length
            const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
            const page = Math.min(filters.page, totalPages)
            const startPage = (page - 1) * PAGE_SIZE

            resolve({
                results: {
                    items: results.slice(startPage, startPage + PAGE_SIZE),
                    total: total,
                    page: page,
                    pageSize: PAGE_SIZE,
                    totalPages: totalPages
                }
            })
        }, 400)
    })
}



