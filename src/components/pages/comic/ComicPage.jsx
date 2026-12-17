import { Fragment, useCallback, useEffect } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import styles from '../../../styles/pages/ComicPage.module.css';
import Text from '../../common/Text.jsx';
import Button from '../../common/Button.jsx';
import { useLocale } from '../../../context/LocaleContext.jsx';
import { comic, pageImage, protectImageProps } from '../../../content/comic.js';
import { comicTranslations } from '../../../locales/comic.js';
import { landingAssets } from '../../../content/landing.assets.js';

const NAV_COLOR = '#9599C3';
const NAV_MAIN_COLOR = '#FFFFFF';

/**
 * Читалка комикса: /comic/:page. Вход в комикс — через архив (/comic), чтобы не заспойлерить последние страницы.
 * Страницы больше comic.freePages показываются как приглашение на Patreon.
 */
export default function ComicPage() {
    const { page: pageParam } = useParams();
    const navigate = useNavigate();
    const { isRu, localizePath } = useLocale();
    const t = comicTranslations[isRu ? 'ru' : 'en'];
    const { freePages, totalPages, patreonUrl } = comic;

    const page = Number(pageParam);
    const isValid = Number.isInteger(page) && page >= 1 && page <= totalPages;
    const isPaid = page > freePages;
    const lastReadable = Math.min(freePages + 1, totalPages); // дальше первой платной не листаем

    const pathTo = useCallback((n) => localizePath(`/comic/${n}`), [localizePath]);

    const go = useCallback(
        (n) => {
            if (n >= 1 && n <= lastReadable && n !== page) {
                navigate(pathTo(n));
            }
        },
        [navigate, pathTo, page, lastReadable]
    );

    // Листание стрелками ← →
    useEffect(() => {
        const onKey = (e) => {
            if (e.target instanceof HTMLElement && e.target.closest('input, textarea')) {
                return;
            }
            if (e.key === 'ArrowLeft') go(page - 1);
            if (e.key === 'ArrowRight') go(page + 1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [go, page]);

    if (!isValid) {
        return <Navigate to={localizePath('/comic/archive')} replace />;
    }

    const src = pageImage(isRu ? 'ru' : 'en', page);
    const navItems = [
        { label: t.first, to: 1, disabled: page === 1, color: NAV_COLOR },
        { label: t.prev, to: page - 1, disabled: page === 1, color: NAV_MAIN_COLOR },
        { label: t.archive, href: localizePath('/comic/archive'), color: NAV_COLOR },
        { label: t.next, to: page + 1, disabled: page >= lastReadable, color: NAV_MAIN_COLOR },
        { label: t.last, to: freePages, disabled: page === freePages, color: NAV_COLOR },
    ];

    return (
        <section className={styles.page} style={{ '--comic-bg': `url(${landingAssets.heroBg.desktop})` }}>
            <Text variant="h1" className={styles.title}>
                {t.title}
            </Text>

            <div className={styles.panel}>
                {isPaid ? (
                    <div className={styles.paywall}>
                        <Text variant="h2" color="#E2D4C1">
                            {t.paywallTitle}
                        </Text>
                        <Text color="#DADCED" className={styles.paywallText}>
                            {t.paywallText(totalPages - freePages)}
                        </Text>
                        <Button onClick={() => window.open(patreonUrl, '_blank', 'noopener,noreferrer')}>
                            {t.paywallButton}
                        </Button>
                    </div>
                ) : (
                    <button
                        type="button"
                        className={styles.pageImageButton}
                        onClick={() => go(page + 1)}
                        aria-label={t.next}
                    >
                        {src ? (
                            <img src={src} alt={t.imageAlt(page)} className={styles.pageImage} {...protectImageProps} />
                        ) : (
                            <div className={styles.placeholder}>
                                {t.pageLabel} {page}
                            </div>
                        )}
                    </button>
                )}
                <Text variant="body" className={styles.pageNumber}>
                    #{page}
                </Text>
            </div>

            <nav className={styles.nav} aria-label={t.title}>
                {navItems.map((item, i) => (
                    <Fragment key={item.label}>
                        {i > 0 && (
                            <Text variant="h3" className={styles.separator} aria-hidden="true">
                                |
                            </Text>
                        )}
                        {item.href ? (
                            <Link to={item.href} className={styles.navItem}>
                                <Text variant="h3" color={item.color}>
                                    {item.label}
                                </Text>
                            </Link>
                        ) : (
                            <button
                                type="button"
                                className={`${styles.navItem} ${item.disabled ? styles.navDisabled : ''}`}
                                disabled={item.disabled}
                                onClick={() => go(item.to)}
                            >
                                <Text variant="h3" color={item.color}>
                                    {item.label}
                                </Text>
                            </button>
                        )}
                    </Fragment>
                ))}
            </nav>
        </section>
    );
}
