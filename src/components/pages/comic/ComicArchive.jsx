import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from '../../../styles/pages/ComicPage.module.css';
import Text from '../../common/Text.jsx';
import { useLocale } from '../../../context/LocaleContext.jsx';
import { comic, pageImage, protectImageProps } from '../../../content/comic.js';
import { comicTranslations } from '../../../locales/comic.js';
import { landingAssets } from '../../../content/landing.assets.js';

/**
 * Архив комикса — вход в комикс (/comic и /comic/archive).
 * Страницы разбиты по главам: плашка главы раскрывается и показывает её страницы.
 * Платные страницы (больше freePages) ведут на приглашение Patreon.
 */
export default function ComicArchive() {
    const { isRu } = useLocale();
    const lang = isRu ? 'ru' : 'en';
    const t = comicTranslations[lang];
    const [openId, setOpenId] = useState(null);

    return (
        <section className={styles.page} style={{ '--comic-bg': `url(${landingAssets.heroBg.desktop})` }}>
            <Text variant="h1" className={styles.title}>
                {t.archiveTitle}
            </Text>
            <Text color="#DADCED" className={styles.archiveText}>
                {t.archiveText}
            </Text>

            <div className={styles.chapters}>
                {comic.chapters.map((chapter) => (
                    <Chapter
                        key={chapter.id}
                        chapter={chapter}
                        lang={lang}
                        t={t}
                        open={openId === chapter.id}
                        onToggle={() => setOpenId(openId === chapter.id ? null : chapter.id)}
                    />
                ))}
            </div>
        </section>
    );
}

function Chapter({ chapter, lang, t, open, onToggle }) {
    const { localizePath } = useLocale();
    const { freePages, totalPages } = comic;
    const hasPages = chapter.from !== undefined;
    const to = chapter.to ?? totalPages;
    const title = chapter.title[lang];

    if (!hasPages) {
        return (
            <div className={`${styles.chapter} ${styles.chapterInProgress}`}>
                <div className={styles.chapterHeader}>
                    <Text variant="h3" color="#9599C3">
                        {title}
                    </Text>
                    <Text variant="body" color="#9599C3" className={styles.chapterMeta}>
                        {t.inProgress}
                    </Text>
                </div>
            </div>
        );
    }

    const pages = Array.from({ length: to - chapter.from + 1 }, (_, i) => chapter.from + i);
    const meta = chapter.to === null ? `${t.pagesRange(chapter.from, to)} · ${t.ongoing}` : t.pagesRange(chapter.from, to);
    const panelId = `chapter-${chapter.id}`;

    return (
        <div className={`${styles.chapter} ${open ? styles.chapterOpen : ''}`}>
            <button
                type="button"
                className={styles.chapterHeader}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={onToggle}
            >
                <Text variant="h3" color="#E2D4C1">
                    {title}
                </Text>
                <span className={styles.chapterRight}>
                    <Text variant="body" color="#9599C3" className={styles.chapterMeta}>
                        {meta}
                    </Text>
                    <svg
                        className={`${styles.chapterChevron} ${open ? styles.chapterChevronOpen : ''}`}
                        width="16"
                        height="16"
                        viewBox="0 0 12 12"
                        aria-hidden="true"
                    >
                        <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
            </button>

            {open && (
                <div id={panelId} className={styles.grid}>
                    {pages.map((n) => {
                        const locked = n > freePages;
                        const src = locked ? null : pageImage(lang, n);
                        return (
                            <Link
                                key={n}
                                to={localizePath(`/comic/${locked ? freePages + 1 : n}`)}
                                className={`${styles.thumb} ${locked ? styles.thumbLocked : ''}`}
                                title={t.imageAlt(n)}
                            >
                                {src ? (
                                    <img src={src} alt="" className={styles.thumbImage} loading="lazy" {...protectImageProps} />
                                ) : (
                                    <>
                                        <Text variant="h3" color={locked ? '#92C5FF' : '#DADCED'}>
                                            {n}
                                        </Text>
                                        {locked && (
                                            <Text variant="sign" color="#9599C3">
                                                {t.archiveLocked}
                                            </Text>
                                        )}
                                    </>
                                )}
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
