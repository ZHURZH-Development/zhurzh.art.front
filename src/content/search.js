import { articlesListing } from './articlesListing.js';
import { vocabulary } from './vocabulary.js';
import { vocabularyWords } from './vocabularyWords.js';
import { whoAreThey } from './articles/whoAreThey.js';
import { physiology } from './articles/physiology.js';
import { reproduction } from './articles/reproduction.js';
import { names } from './articles/names.js';
import { growth } from './articles/growth.js';
import { community } from './articles/community.js';

/**
 * Поиск библиотеки: статьи (название, описание, заголовки разделов), слова словарика и упоминания в текстах статей.
 * Ищет сразу по русскому и английскому, показывает на языке страницы.
 * Новую статью с текстом нужно добавить в articleTexts — под тем же id, что в articlesListing.
 */
const articleTexts = { whoAreThey, physiology, reproduction, names, growth, community };

/** Это не текст статьи, а кнопки, меню, подписи вкладок и одинаковый блок в конце */
const SKIP_KEYS = /^(title|exploreTitle|exploreText|\w*Button|stage\d+|anatomy\w+)$/;

const STOP_WORDS = new Set(
    ('a an the of in on to and or for is are was do does did how what who why where when which about with ' +
        'и в во на о об про у с со к по из за для ли а не что такое такой такая кто как какой какая какие это где когда почему зачем').split(' ')
);

const WORD = /[\p{L}\p{N}’'ʼ]+/gu;
const RU_ENDING = /(иями|ями|ами|ого|его|ому|ему|ыми|ими|ией|ов|ев|ей|ой|ий|ый|ая|яя|ое|ее|ые|ие|ую|юю|ом|ем|ам|ям|ах|ях|[ыиаяоеуюьй])$/;

const normalize = (word) => word.toLowerCase().replace(/ё/g, 'е').replace(/[’'ʼ]/g, '');

/** Слово запроса → проверка слова в тексте; окончания отбрасываем, чтобы «виверны» находили «виверн» */
function toMatcher(word) {
    const ending = /[а-я]/.test(word) ? RU_ENDING : /(ies|(?<!s)s)$/;
    const stem = word.replace(ending, '');
    if (stem.length >= 4) return (w) => w.startsWith(stem);
    // короткие слова («яйцо», «eggs»): основа + короткое окончание, иначе находилось бы лишнее
    return (w) => w.startsWith(word) || (stem.length === 3 && w.startsWith(stem) && w.length <= stem.length + 3);
}

function parseQuery(query) {
    const words = (query.match(WORD) ?? []).map(normalize).filter(Boolean);
    const meaningful = words.filter((w) => !STOP_WORDS.has(w));
    return meaningful.join('').length < 2 ? [] : meaningful.map(toMatcher);
}

const matches = (text, matchers) => {
    const words = (text?.match(WORD) ?? []).map(normalize);
    return matchers.every((m) => words.some(m));
};

/** Текст без разметки [[…]] и **…** */
const plain = (text) => text.replace(/\[\[|\]\]|\*\*/g, '');

/** Делит текст на куски [{ text, hit }] — чтобы выделить найденные слова */
function highlight(text, matchers) {
    const parts = [];
    let last = 0;
    for (const m of text.matchAll(WORD)) {
        if (!matchers.some((f) => f(normalize(m[0])))) continue;
        parts.push({ text: text.slice(last, m.index) }, { text: m[0], hit: true });
        last = m.index + m[0].length;
    }
    parts.push({ text: text.slice(last) });
    return parts.filter((p) => p.text);
}

/** Кусочек абзаца вокруг первого найденного слова */
function snippet(text, matchers) {
    const first = [...text.matchAll(WORD)].find((m) => matchers.some((f) => f(normalize(m[0]))));
    let from = Math.max(0, (first?.index ?? 0) - 60);
    let to = Math.min(text.length, from + 170);
    if (from > 0) from = text.indexOf(' ', from) + 1;
    if (to < text.length) to = text.lastIndexOf(' ', to);
    return highlight(`${from > 0 ? '…' : ''}${text.slice(from, to)}${to < text.length ? '…' : ''}`, matchers);
}

/** id слова на странице книги: по нему открывается нужное место */
export const wordId = (en) => `word-${en.toLowerCase().replace(/[’“”]/g, '').replace(/[^a-z0-9]+/g, '-')}`;

export function searchLibrary(query, lang) {
    const matchers = parseQuery(query);
    if (!matchers.length) return null;
    const pick = (ru, en) => (lang === 'ru' ? ru : en);

    const allWords = vocabulary.books.flatMap((book) =>
        (vocabularyWords[book.id] ?? []).flatMap((group) => group.words.map((word) => ({ book, word })))
    );
    const byTerm = allWords.filter(({ word: [ru, en] }) => matches(ru, matchers) || matches(en, matchers));
    const byNote = allWords.filter((w) => !byTerm.includes(w) && (matches(w.word[2], matchers) || matches(w.word[3], matchers)));
    const words = [...byTerm, ...byNote].map(({ book, word: [ru, en, noteRu, noteEn] }) => ({
        id: `${book.id}/${en}`,
        term: pick(ru, en),
        note: pick(noteRu, noteEn),
        book: book.title[lang],
        path: `/vocabulary/${book.id}#${wordId(en)}`,
    }));

    // Запрос на другом языке («Вирпулис» на английской странице): в тексте выделяем перевод найденного слова
    const translated = byTerm.flatMap(({ word: [ru, en] }) =>
        matches(pick(ru, en), matchers) ? [] : parseQuery(pick(ru, en))
    );
    const marks = [...matchers, ...translated];

    const ranked = [];
    const mentions = [];
    for (const article of articlesListing) {
        const texts = articleTexts[article.id];
        const keys = texts ? Object.keys(texts.ru).filter((key) => !SKIP_KEYS.test(key)) : [];
        const hit = (key) => matches(texts.ru[key], matchers) || matches(texts.en[key], matchers);
        const title = pick(article.title, article.titleEn);

        const rank = [
            [article.title, article.titleEn],
            keys.filter((key) => key.endsWith('Title')).flatMap((key) => [texts.ru[key], texts.en[key]]),
            [article.description, article.descriptionEn],
        ].findIndex((list) => list.some((text) => matches(text, matchers)));
        if (rank !== -1) {
            ranked.push({
                rank,
                id: article.id,
                title,
                description: pick(article.description, article.descriptionEn),
                image: article.image,
                path: article.path,
                inDevelopment: article.inDevelopment,
            });
        }

        const items = keys.filter((key) => !key.endsWith('Title') && hit(key)).map((key) => {
            const raw = texts[lang][key] ?? texts.ru[key];
            return {
                key,
                parts: snippet(plain(raw), marks),
                // начало абзаца — по нему страница статьи находит нужное место (**название** бывает вынесено в заголовок)
                find: plain(raw.replace(/^\*\*.+?\*\*\s*/s, '')).slice(1, 70),
            };
        });
        if (items.length) mentions.push({ id: article.id, title, path: article.path, items });
    }
    ranked.sort((a, b) => a.rank - b.rank);

    return { articles: ranked, words, mentions };
}
