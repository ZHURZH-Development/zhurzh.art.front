/**
 * Страница «Словарик» — библиотека, где каждая книга ведёт в свой раздел (/vocabulary/<id>).
 * Чтобы добавить книгу (дрейки, змеи…), положи картинку в public/images/vocabulary и допиши её в books.
 * Слова каждой книги — в vocabularyWords.js под тем же id; пока слов нет, раздел показывает «в разработке».
 * Картинки книг — 559×698, как первые три: от этого зависит, что они ровно стоят на полке.
 */
export const vocabulary = {
    background: '/images/vocabulary/library.webp',
    books: [
        { id: 'wyverns', image: '/images/vocabulary/book-wyverns.webp', background: '#0f2440', accent: '#8f8cff', title: { ru: 'Мир виверн', en: 'World of Wyverns' } },
        { id: 'dragons', image: '/images/vocabulary/book-dragons.webp', background: '#2a0d10', accent: '#f0a870', title: { ru: 'Мир драконов', en: 'World of Dragons' } },
        { id: 'general', image: '/images/vocabulary/book-general.webp', background: '#232428', accent: '#d5d5d5', title: { ru: 'Общее', en: 'General' } },
    ],
    text: {
        ru: { title: 'Библиотека', inDevelopment: 'Раздел в разработке', back: 'В библиотеку' },
        en: { title: 'Library', inDevelopment: 'This section is in development', back: 'Back to Library' },
    },
};
