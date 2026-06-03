import { FormatChoice, type Item } from "../types";

export const MOCK_ITEMS: Item[] = [
    {id: 1, title: 'Frontend Developer', company: {id: 1, name: 'НПО Система'}, category: {id: 1, name: 'Frontend Developer'}, format: FormatChoice.OFFICE, level: 'middle', salary: "100 000", description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum laudantium accusantium, nostrum reprehenderit obcaecati provident.'},
    {id: 2, title: 'Backend Developer', company: {id: 2, name: 'PROWEB'}, category: {id: 2, name: 'Backend Developer'}, format: FormatChoice.HYBRID, level: 'senior', salary: "140 000", description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum laudantium accusantium, nostrum reprehenderit obcaecati provident.'},
    {id: 3, title: 'FullStack Developer', company: {id: 3, name: 'Яндекс'}, category: {id: 3, name: 'Full stack'}, format: FormatChoice.REMOTE, level: 'junior', salary: "80 000", description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum laudantium accusantium, nostrum reprehenderit obcaecati provident.'},
    {id: 4, title: 'DevOps', company: {id: 4, name: 'Google'}, category: {id: 4, name: 'DevOps'}, format: FormatChoice.HYBRID, level: 'middle', salary: "115 000", description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum laudantium accusantium, nostrum reprehenderit obcaecati provident.'},
    {id: 5, title: 'IOS Developer', company: {id: 1, name: 'НПО Система'}, category: {id: 5, name: 'IOS Developers'}, format: FormatChoice.OFFICE, level: 'senior', salary: "200 000", description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum laudantium accusantium, nostrum reprehenderit obcaecati provident.'},
    {id: 6, title: 'Android Developer', company: {id: 2, name: 'PROWEB'}, category: {id: 6, name: 'Android'}, format: FormatChoice.HYBRID, level: 'junior', salary: "80 000", description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum laudantium accusantium, nostrum reprehenderit obcaecati provident.'},
    {id: 7, title: 'QA Engineer', company: {id: 3, name: 'Яндекс'}, category: {id: 7, name: 'QA'}, format: FormatChoice.REMOTE, level: 'senior', salary: "170 000", description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum laudantium accusantium, nostrum reprehenderit obcaecati provident.'},
    {id: 8, title: 'ML Engineer', company: {id: 4, name: 'Google'}, category: {id: 8, name: 'ML'}, format: FormatChoice.OFFICE, level: 'senior', salary: "190 000", description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum laudantium accusantium, nostrum reprehenderit obcaecati provident.'},
]

export const CATEGORIES = [
    {id: 0, name: 'all'},
    {id: 1, name: 'Frontend Developer'},
    {id: 2, name: 'Backend Developer'},
    {id: 3, name: 'Full stack'},
    {id: 4, name: 'DevOps'},
    {id: 5, name: 'IOS Developers'},
    {id: 6, name: 'Android'},
    {id: 7, name: 'QA'},
    {id: 8, name: 'ML'},
]

export const FORMATS = [
    { value: 'all', label: 'Все' },
    { value: 'remote', label: 'Удалёнка' },
    { value: 'office', label: 'В офисе' },
    { value: 'hybrid', label: 'Гибрид' },
]

export const LEVELS = [
    {value: 'all', label: 'Все'},
    {value: 'junior', label: 'Junior'},
    {value: 'middle', label: 'Middle'},
    {value: 'senior', label: 'Senior'},
]