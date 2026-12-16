/**
 * Настройки комикса «История Альтумара».
 *
 * Как обновлять раз в неделю (пока без админки):
 *   1. Загрузить новую бесплатную страницу в хранилище (обе версии, en и ru) — см. pageImage ниже.
 *   2. Увеличить freePages на 1 (и totalPages, если на Patreon вышла новая страница).
 *
 * Платные страницы (больше freePages) на сайте не хранятся: вместо них показывается
 * приглашение на Patreon.
 */
export const comic = {
    totalPages: 125, // всего вышло страниц (включая платные на Patreon)
    freePages: 99, // сколько страниц уже в открытом доступе
    patreonUrl: 'https://www.patreon.com/collection/39648',

    /**
     * Главы для архива. from/to — номера страниц включительно.
     * to: null — глава ещё идёт: в неё входят все вышедшие страницы до totalPages.
     * Глава без from — «в процессе», страниц пока нет.
     */
    chapters: [
        { id: 'prologue', from: 1, to: 88, title: { ru: 'Пролог. История Альтумара', en: 'Prologue. The Story of Altumar' } },
        { id: 'chapter1', from: 89, to: null, title: { ru: 'Глава 1. Встреча', en: 'Chapter 1. The Meeting' } },
        { id: 'chapter2', title: { ru: 'Глава 2. Империя', en: 'Chapter 2. The Empire' } },
        { id: 'chapter3', title: { ru: 'Глава 3. Весть о вивернах', en: 'Chapter 3. Word of the Wyverns' } },
    ],
};

// Адрес картинки страницы. Пока картинок нет — возвращаем null, и на сайте видна серая заглушка.
// Когда страницы будут загружены, например в storage.yandexcloud.net/zhurzh/comic/en/001.webp:
//   return `https://storage.yandexcloud.net/zhurzh/comic/${lang}/${String(page).padStart(3, '0')}.webp`;
// eslint-disable-next-line no-unused-vars
export function pageImage(lang, page) {
    return null;
}
