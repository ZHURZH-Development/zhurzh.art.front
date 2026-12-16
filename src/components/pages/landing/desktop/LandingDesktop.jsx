import React, { useCallback, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from '../../../../styles/pages/landing/LandingDesktop.module.css';
import Text from '../../../common/Text.jsx';
import Button from '../../../common/Button.jsx';
import { useLocale } from '../../../../context/LocaleContext.jsx';
import { landingTranslations } from '../../../../locales/landing.js';
import { landingAssets } from '../../../../content/landing.assets.js';
import { landingMobileAssets } from '../../../../content/landing.mobile.assets.js';

export default function LandingDesktop() {
    const navigate = useNavigate();
    const { isRu, localizePath } = useLocale();
    const t = landingTranslations[isRu ? 'ru' : 'en'];
    const a = landingAssets;
    const tiles = landingMobileAssets;

    const altumarTitleRef = useRef(null);
    const articlesPath = localizePath('/articles');

    const scrollToAltumar = useCallback(() => {
        const el = altumarTitleRef.current;
        if (!el) {
            return;
        }
        // Центрируем весь блок «The Story of Altumar» в видимой области под фиксированным хедером
        const section = el.closest('section') ?? el;
        const headerEl = document.querySelector('header');
        const headerPx = headerEl ? headerEl.getBoundingClientRect().height : 64;
        const rect = section.getBoundingClientRect();
        const visible = window.innerHeight - headerPx;
        const centerShift = Math.max(0, (visible - rect.height) / 2);
        const top = rect.top + window.scrollY - headerPx - centerShift;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }, []);

    const openComic = useCallback(() => {
        navigate(localizePath('/comic/archive'));
    }, [navigate, localizePath]);

    const goArticles = useCallback(() => {
        if (isRu) {
            navigate(articlesPath);
        } else {
            window.open('https://www.patreon.com/collection/783458', '_blank', 'noopener,noreferrer');
        }
    }, [isRu, navigate, articlesPath]);

    const goPatreon = useCallback(() => {
        if (isRu) {
            window.open('https://t.me/ZhurzhArt', '_blank', 'noopener,noreferrer');
        } else {
            window.open('https://www.patreon.com/c/ZHURZH_dragonartist', '_blank', 'noopener,noreferrer');
        }
    }, [isRu]);

    const fullComicHref = isRu ? 'https://t.me/ZhurzhArt/30' : 'https://www.patreon.com/collection/39648';
    const worldLoreHref = isRu ? articlesPath : 'https://www.patreon.com/collection/783458';
    const communityHref = isRu ? 'https://t.me/ZhurzhArt' : 'https://www.patreon.com/c/ZHURZH_dragonartist';

    return (
        <div className={styles.wrapper}>
            <section className={styles.fullScreenSection}>
                <div
                    className={styles.backgroundImage}
                    style={{ backgroundImage: `url(${a.heroBg.desktop})` }}
                />
                <div className={styles.overlay} />
                <div className={styles.contentContainer}>
                    <div className={styles.contentWrapper}>
                        <div className={styles.textContent}>
                            <Text variant="h1" className={`${styles.sectionTitle} ${styles.titleReminiscence}`}>
                                {t.heroTitle}
                            </Text>
                            <div className={styles.textParagraphs}>
                                <Text variant="body" className={styles.paragraph}>
                                    {t.heroP1}
                                </Text>
                                <Text variant="body" className={styles.paragraph}>
                                    {t.heroP2}
                                </Text>
                            </div>
                            <div className={styles.buttonWrapper}>
                                <Button type="button" onClick={scrollToAltumar} className={styles.actionButton}>
                                    {t.diveIntoWorld}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.fullScreenSection}>
                <div
                    className={styles.backgroundImage}
                    style={{ backgroundImage: `url(${a.altumarBg.desktop})` }}
                />
                <div className={styles.overlay} />
                <div className={styles.contentContainer}>
                    <div className={styles.contentWrapper}>
                        <div className={styles.textContent}>
                            <div ref={altumarTitleRef} className={styles.altumarScrollTarget}>
                                <Text variant="h1" className={`${styles.sectionTitle} ${styles.titleAltumar}`}>
                                    {t.altumarTitle}
                                </Text>
                            </div>
                            <Text variant="body" className={styles.paragraph}>
                                {t.altumarP}
                            </Text>
                            <div className={styles.buttonWrapper}>
                                <Button type="button" onClick={openComic} className={styles.actionButton}>
                                    {t.readComic}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.fullScreenSection}>
                <div
                    className={styles.backgroundImage}
                    style={{ backgroundImage: `url(${a.settingBg.desktop})` }}
                />
                <div className={styles.overlay} />
                <div className={styles.contentContainer}>
                    <div className={styles.contentWrapper}>
                        <div className={styles.textContent}>
                            <Text variant="h1" className={`${styles.sectionTitle} ${styles.titleSetting}`}>
                                {t.settingTitle}
                            </Text>
                            <Text variant="body" className={styles.paragraph}>
                                {t.settingP}
                            </Text>
                            <div className={styles.buttonWrapper}>
                                <Button type="button" onClick={goArticles} className={styles.actionButton}>
                                    {t.toArticles}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.fullScreenSection}>
                <div
                    className={styles.backgroundImage}
                    style={{ backgroundImage: `url(${a.supportBg.desktop})` }}
                />
                <div className={styles.overlay} />
                <div className={styles.contentContainer}>
                    <div className={styles.contentWrapper}>
                        <div className={styles.textContent}>
                            <Text variant="h1" className={`${styles.sectionTitle} ${styles.titleSupport}`}>
                                {t.joinCommunityTitle}
                            </Text>
                            <Text variant="body" className={styles.paragraph}>
                                {!isRu ? (
                                    <>
                                        Subscribe on Patreon to read{' '}
                                        <span style={{ color: '#FD9DFF' }}>over 100 pages of the comic</span>, be
                                        the first to discover secrets of the underwater world in articles, and see
                                        more than 60 wyvern illustrations.{' '}
                                        <span style={{ color: '#9DB9FF' }}>Join the Discord server</span> and connect
                                        with fellow fans!
                                    </>
                                ) : (
                                    t.joinCommunityP
                                )}
                            </Text>
                        </div>
                    </div>
                    <div className={styles.communityTilesWrapper}>
                        <div className={styles.communityTiles}>
                            <CommunityTile
                                href={fullComicHref}
                                external
                                src={tiles.tileFullComic}
                                label={t.tileFullComic}
                                s={styles}
                            />
                            <CommunityTile
                                href={worldLoreHref}
                                external={!isRu}
                                src={tiles.tileWorldLore}
                                label={t.tileWorldLore}
                                s={styles}
                            />
                            <CommunityTile
                                href={communityHref}
                                external
                                src={tiles.tileCommunity}
                                label={t.tileCommunity}
                                s={styles}
                            />
                        </div>
                    </div>
                    <div className={styles.contentWrapper}>
                        <div className={styles.textContent}>
                            <div className={styles.buttonWrapper}>
                                <Button type="button" onClick={goPatreon} className={styles.actionButton}>
                                    {t.supportCtaLabel}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}

function CommunityTile({ href, external, src, label, s }) {
    const inner = (
        <>
            <img src={src} alt="" className={s.communityTileImage} />
            <span className={s.communityTileLabel}>{label}</span>
        </>
    );

    if (!external) {
        return (
            <Link to={href} className={s.communityTileLink}>
                {inner}
            </Link>
        );
    }

    return (
        <a href={href} className={s.communityTileLink} target="_blank" rel="noopener noreferrer">
            {inner}
        </a>
    );
}
