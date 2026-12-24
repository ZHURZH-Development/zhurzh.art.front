import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from '../../styles/common/Header.module.css';
import Text from './Text.jsx';
import { useLocale } from '../../context/LocaleContext.jsx';
import { headerTranslations } from '../../locales/landing.js';
import { accountTranslations } from '../../locales/account.js';
import useIsMobile from '../../hooks/useIsMobile.js';
import { useAuth } from '../../context/AuthContext.jsx';

const LOGO_URL = 'https://storage.yandexcloud.net/zhurzh/landing/logo.png';

const LINK_COLOR = '#92c5ff';
const DISABLED_COLOR = '#5A718D';

/** Стрелочка вниз рядом с пунктами, у которых есть выпадающее меню */
function ChevronDown({ open }) {
    return (
        <svg
            className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}
            width="12"
            height="12"
            viewBox="0 0 12 12"
            aria-hidden="true"
        >
            <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/** Значок профиля (аккаунта) */
function ProfileIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8.5" r="3.75" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M4.75 19.5c1.2-3.3 4-5 7.25-5s6.05 1.7 7.25 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

/**
 * Один пункт меню.
 * item: { label, to? (внутренняя ссылка), href? (внешняя), disabled? (раздел в разработке) }
 */
function NavItem({ item, className, color = LINK_COLOR, onClick }) {
    const label = (
        <Text variant="body" color={item.disabled ? DISABLED_COLOR : color}>
            {item.label}
        </Text>
    );
    if (item.disabled) {
        return (
            <span className={`${className} ${styles.navLinkDisabled}`} aria-disabled="true">
                {label}
            </span>
        );
    }
    if (item.to) {
        return (
            <Link to={item.to} className={className} onClick={onClick}>
                {label}
            </Link>
        );
    }
    return (
        <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
            {label}
        </a>
    );
}

/** Пункт хедера с выпадающим меню: открывается при наведении и по клику */
function NavDropdown({ label, items }) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef(null);
    const { pathname } = useLocation();

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (!open) {
            return undefined;
        }
        const onDocClick = (e) => {
            if (rootRef.current && !rootRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        const onKey = (e) => {
            if (e.key === 'Escape') {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', onDocClick);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onDocClick);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    return (
        <div
            ref={rootRef}
            className={styles.dropdown}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
        >
            <button
                type="button"
                className={`${styles.navLink} ${styles.dropdownToggle}`}
                aria-haspopup="true"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
            >
                <Text variant="body" color={LINK_COLOR}>
                    {label}
                </Text>
                <ChevronDown open={open} />
            </button>
            <div className={`${styles.dropdownMenu} ${open ? styles.dropdownMenuOpen : ''}`}>
                {items.map((item) => (
                    <NavItem
                        key={item.label}
                        item={item}
                        className={styles.dropdownItem}
                        onClick={() => setOpen(false)}
                    />
                ))}
            </div>
        </div>
    );
}

export default function Header() {
    const isMobile = useIsMobile();
    const { pathname } = useLocation();
    const { isRu, localizePath } = useLocale();
    const t = headerTranslations[isRu ? 'ru' : 'en'];
    const ta = accountTranslations[isRu ? 'ru' : 'en'];
    const { isAuthenticated } = useAuth();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const homePath = localizePath('/');
    // В кабинет — если уже вошли; иначе на страницу логина
    const accountPath = localizePath(isAuthenticated ? '/account' : '/login');

    // Структура меню. disabled — раздел в разработке: виден, но не кликабелен
    const comicItem = { label: t.comic, to: localizePath('/comic/archive') };
    const worldItems = [
        { label: t.articlesLore, to: localizePath('/articles') },
        { label: t.worldMap, disabled: true },
        { label: t.characters, disabled: true },
        { label: t.vocabulary, to: localizePath('/vocabulary') },
    ];
    const shopItem = { label: t.shop, disabled: true };
    const aboutItems = [
        { label: t.aboutAuthor, disabled: true },
        // Пока статья «Сообщество» не готова (только на русском) — пункт не кликабельный
        { label: t.community, disabled: true },
        {
            label: t.support,
            href: isRu ? 'https://t.me/ZhurzhArt' : 'https://www.patreon.com/c/ZHURZH_dragonartist',
        },
    ];

    const closeDrawer = useCallback(() => setDrawerOpen(false), []);
    const openDrawer = useCallback(() => setDrawerOpen(true), []);

    useEffect(() => {
        if (!isMobile) {
            setDrawerOpen(false);
        }
    }, [isMobile]);

    useEffect(() => {
        if (!drawerOpen) {
            return undefined;
        }
        const onKey = (e) => {
            if (e.key === 'Escape') {
                closeDrawer();
            }
        };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [drawerOpen, closeDrawer]);

    const menuAria = isRu ? 'Открыть меню' : 'Open menu';

    const onLogoClick = useCallback(
        (e) => {
            if (pathname === homePath) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        },
        [pathname, homePath]
    );

    return (
        <>
            <header className={styles.header}>
                <div className={styles.container}>
                    <Link to={homePath} className={styles.logoLink} onClick={onLogoClick}>
                        <img src={LOGO_URL} alt={t.siteTitle} className={styles.logoImg} />
                    </Link>

                    {isMobile ? (
                        <button
                            type="button"
                            className={styles.burger}
                            aria-expanded={drawerOpen}
                            aria-controls="site-nav-drawer"
                            aria-label={menuAria}
                            onClick={() => (drawerOpen ? closeDrawer() : openDrawer())}
                        >
                            <img src="/images/burger.svg" alt="" width={26} height={18} />
                        </button>
                    ) : (
                        <nav className={styles.nav} aria-label="Main">
                            <NavItem item={comicItem} className={styles.navLink} />
                            <NavDropdown label={t.world} items={worldItems} />
                            <NavItem item={shopItem} className={styles.navLink} />
                            <NavDropdown label={t.about} items={aboutItems} />
                            <Link
                                to={accountPath}
                                className={`${styles.navLink} ${styles.profileLink}`}
                                aria-label={ta.menuTitle}
                                title={ta.menuTitle}
                            >
                                <ProfileIcon />
                            </Link>
                        </nav>
                    )}
                </div>
            </header>

            {isMobile && (
                <>
                    <div
                        className={`${styles.backdrop} ${drawerOpen ? styles.backdropVisible : ''}`}
                        aria-hidden={!drawerOpen}
                        onClick={closeDrawer}
                    />
                    <aside
                        id="site-nav-drawer"
                        className={`${styles.drawer} ${drawerOpen ? styles.drawerOpen : ''}`}
                        aria-hidden={!drawerOpen}
                    >
                        <div className={styles.drawerLinks}>
                            <Link to={accountPath} className={styles.drawerNavLink} onClick={closeDrawer}>
                                <Text variant="body" color="var(--gold)">
                                    {ta.menuTitle}
                                </Text>
                            </Link>
                            <NavItem item={comicItem} className={styles.drawerNavLink} onClick={closeDrawer} />

                            <Text variant="body" color="#9599C3" className={styles.drawerGroupTitle}>
                                {t.world}
                            </Text>
                            {worldItems.map((item) => (
                                <NavItem
                                    key={item.label}
                                    item={item}
                                    className={`${styles.drawerNavLink} ${styles.drawerSubLink}`}
                                    onClick={closeDrawer}
                                />
                            ))}

                            <NavItem item={shopItem} className={styles.drawerNavLink} onClick={closeDrawer} />

                            <Text variant="body" color="#9599C3" className={styles.drawerGroupTitle}>
                                {t.about}
                            </Text>
                            {aboutItems.map((item) => (
                                <NavItem
                                    key={item.label}
                                    item={item}
                                    className={`${styles.drawerNavLink} ${styles.drawerSubLink}`}
                                    onClick={closeDrawer}
                                />
                            ))}
                        </div>
                    </aside>
                </>
            )}
        </>
    );
}
