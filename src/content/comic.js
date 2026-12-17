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

/**
 * Сколько страниц уже загружено для каждого языка (страницы 1…N).
 * Пока картинки лежат в самом сайте: public/comic/en/001.webp, 002.webp …
 * Формат: WebP, 1200px по ширине, ~60–170 КБ.
 * Если страница ещё не загружена — на сайте видна серая заглушка.
 */
const uploadedPages = { en: 10, ru: 0 };

export function pageImage(lang, page) {
    if (page < 1 || page > (uploadedPages[lang] ?? 0)) return null;
    return `/comic/${lang}/${String(page).padStart(3, '0')}.webp`;
}

/**
 * Простая защита картинок комикса от сохранения: нет меню по правой кнопке,
 * картинку нельзя перетащить на рабочий стол, на телефоне не появляется меню «Сохранить».
 * Полностью защитить картинку в браузере невозможно (её всегда можно заскриншотить),
 * но так сохранить её «в два клика» уже не получится.
 */
export const protectImageProps = {
    draggable: false,
    onContextMenu: (e) => e.preventDefault(),
    onDragStart: (e) => e.preventDefault(),
};
