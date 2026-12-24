import { useMemo, useState } from 'react';
import { Link, useNavigationType } from 'react-router-dom';
import styles from '../../../styles/pages/LibrarySearch.module.css';
import { useLocale } from '../../../context/LocaleContext.jsx';
import { searchLibrary } from '../../../content/search.js';

const STORAGE_KEY = 'librarySearch';

const labels = {
    ru: {
        placeholder: 'Поиск по словарику и статьям',
        clear: 'Очистить поиск',
        articles: 'Статьи',
        words: 'В словарике',
        mentions: 'Упоминания в статьях',
        inDevelopment: '[В РАЗРАБОТКЕ]',
        empty: 'Ничего не нашлось. Попробуйте другое слово.',
        more: (n) => `Показать ещё ${n}`,
    },
    en: {
        placeholder: 'Search the vocabulary and articles',
        clear: 'Clear search',
        articles: 'Articles',
        words: 'In the vocabulary',
        mentions: 'Mentions in articles',
        inDevelopment: '[IN DEVELOPMENT]',
        empty: 'Nothing found. Try another word.',
        more: (n) => `Show ${n} more`,
    },
};

/** Список, который сначала показывает только первые limit строк */
function ShortList({ items, limit, more, className, children }) {
    const [open, setOpen] = useState(false);
    const hidden = open ? 0 : items.length - limit;
    return (
        <>
            <ul className={className}>{(hidden > 0 ? items.slice(0, limit) : items).map(children)}</ul>
            {hidden > 0 && (
                <button type="button" className={styles.more} onClick={() => setOpen(true)}>
                    {more(hidden)}
                </button>
            )}
        </>
    );
}

/** Поиск библиотеки: сначала статьи, потом слова словарика, потом мелко — упоминания в текстах статей */
export default function LibrarySearch() {
    const { isRu, localizePath } = useLocale();
    const lang = isRu ? 'ru' : 'en';
    const t = labels[lang];
    // вернулись кнопкой «назад» из результата — показываем тот же поиск
    const navigationType = useNavigationType();
    const [query, setQuery] = useState(() =>
        navigationType === 'POP' ? sessionStorage.getItem(STORAGE_KEY) ?? '' : ''
    );
    const results = useMemo(() => searchLibrary(query, lang), [query, lang]);

    const change = (value) => {
        setQuery(value);
        sessionStorage.setItem(STORAGE_KEY, value);
    };

    const isEmpty = results && !results.articles.length && !results.words.length && !results.mentions.length;

    return (
        <div className={styles.search} role="search">
            <div className={styles.field}>
                <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    <path d="m15.5 15.5 5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <input
                    type="text"
                    value={query}
                    placeholder={t.placeholder}
                    aria-label={t.placeholder}
                    autoComplete="off"
                    onChange={(e) => change(e.target.value)}
                    onKeyDown={(e) => e.key === 'Escape' && change('')}
                />
                {query && (
                    <button type="button" className={styles.clear} aria-label={t.clear} onClick={() => change('')}>
                        ×
                    </button>
                )}
            </div>

            {results && (
                // key — чтобы при новом запросе списки снова были короткими
                <div className={styles.results} key={query}>
                    {isEmpty && <p className={styles.empty}>{t.empty}</p>}

                    {results.articles.length > 0 && (
                        <section>
                            <h2 className={styles.heading}>{t.articles}</h2>
                            <ShortList items={results.articles} limit={3} more={t.more} className={styles.list}>
                                {(article) => {
                                    const content = (
                                        <>
                                            <img src={article.image} alt="" />
                                            <span>
                                                <span className={styles.articleTitle}>{article.title}</span>
                                                {article.inDevelopment ? (
                                                    <span className={styles.badge}>{t.inDevelopment}</span>
                                                ) : (
                                                    <span className={styles.note}>{article.description}</span>
                                                )}
                                            </span>
                                        </>
                                    );
                                    return (
                                        <li key={article.id}>
                                            {article.inDevelopment ? (
                                                <div className={`${styles.article} ${styles.articleDisabled}`}>{content}</div>
                                            ) : (
                                                <Link to={localizePath(article.path)} className={styles.article}>{content}</Link>
                                            )}
                                        </li>
                                    );
                                }}
                            </ShortList>
                        </section>
                    )}

                    {results.words.length > 0 && (
                        <section>
                            <h2 className={styles.heading}>{t.words}</h2>
                            <ShortList items={results.words} limit={4} more={t.more} className={styles.list}>
                                {(word) => (
                                    <li key={word.id}>
                                        <Link to={localizePath(word.path)} className={styles.word}>
                                            <span className={styles.term}>{word.term}</span>
                                            <span className={styles.book}>{word.book}</span>
                                            {word.note && <span className={styles.note}>{word.note}</span>}
                                        </Link>
                                    </li>
                                )}
                            </ShortList>
                        </section>
                    )}

                    {results.mentions.length > 0 && (
                        <section>
                            <h2 className={styles.heading}>{t.mentions}</h2>
                            {results.mentions.map((article) => (
                                <div key={article.id} className={styles.mentions}>
                                    <h3>{article.title}</h3>
                                    <ShortList items={article.items} limit={2} more={t.more} className={styles.list}>
                                        {(item) => (
                                            <li key={item.key}>
                                                <Link to={localizePath(article.path)} state={{ find: item.find }} className={styles.mention}>
                                                    {item.parts.map((part, i) => (part.hit ? <mark key={i}>{part.text}</mark> : part.text))}
                                                </Link>
                                            </li>
                                        )}
                                    </ShortList>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            )}
        </div>
    );
}
