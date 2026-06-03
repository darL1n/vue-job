type ID = number

export const FormatChoice = {
    REMOTE: 'remote',
    OFFICE: 'office',
    HYBRID: 'hybrid'
};

type FormatChoice = typeof FormatChoice[keyof typeof FormatChoice]
export type LevelChoice = 'junior' | 'middle' | 'senior'

export interface Category {
    id: ID;
    name: string;
}

export interface Company extends Category {}

export interface Item {
    id: ID;
    title: string;
    category: Category;
    company: Company;
    description?: string;
    salary: string; 
    format: FormatChoice;
    level: LevelChoice
}

export interface FilterState {
    search: string;
    category: number | null;
    format: FormatChoice;
    level: LevelChoice | 'all';
    page: number;
}

export interface ApiDataResponse {
    items: Item[];
    total: number;
    totalPages: number;
    page: number;
    pageSize: number;
}

export interface ApiResponse {
    results: ApiDataResponse | null
}