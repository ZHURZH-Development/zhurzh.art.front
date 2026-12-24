import { Fragment, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../../../../styles/pages/article/ArticleTemplate.module.css';
import Text from '../../../common/Text.jsx';
import Button from '../../../common/Button.jsx';
import MergedParagraph from './MergedParagraph.jsx';
import { useLocale } from '../../../../context/LocaleContext.jsx';

const TEXT_COLOR = '#DADCED';
const ACCENT_COLOR = '#E6C196'; // вступление и разделители
const SUBHEADING_COLOR = '#E2D4C1'; // маленькие подзаголовки
const TAB_COLOR = '#9599C3';

/**
 * Общий шаблон статьи. Статья описывается списком блоков:
 *   { type: 'p', keys: [...] }              — абзац; несколько ключей на ПК сливаются в один, на телефоне — отдельные абзацы
 *   { type: 'h2', key }                     — подзаголовок раздела
 *   { type: 'h3', key }                     — подзаголовок внутри раздела
 *   { type: 'divider' }                     — · ✦ · ✦ · ✦ ·
 *   { type: 'line' }                        — тонкая горизонтальная линия (между кланами)
 *   { type: 'list', keys: [...], targets? } — список строк; targets — id заголовков h2, тогда это меню навигации
 *   { type: 'bullets', keys: [...] }        — список с маркерами ✦
 *   { type: 'columns', keys: [...] }        — столбики, **название** в начале текста становится заголовком
 *   { type: 'clan', titleKey, textKey, src, keys: [...] } — крупное название по центру, узкое описание, картинка
 *                                             и подразделения столбиками (**название** в начале текста становится заголовком)
 *   { type: 'h2', key, id? }                — id нужен, чтобы на заголовок можно было перейти из меню
 *   { type: 'quote', key }                  — итоговый абзац курсивом по центру
 *   { type: 'image', src?, label?, width?, height? } — картинка (без src — серая заглушка);
 *                                             width/height держат место, пока картинка грузится, чтобы меню не промахивалось
 *   { type: 'pair', items: [{ src?, titleKey, textKey }, …] } — две картинки рядом с подписями
 *   { type: 'switcher', tabs: [{ src?, srcEn?, labelKey }, …] } — картинка с вкладками (srcEn — английская версия картинки)
 *   { type: 'explore' }                     — блок «Исследуйте мир виверн» + кнопка к статьям
 * content = { ru: {...}, en: {...} }; в тексте [[…]] — будущая ссылка (выделяется цветом), **…** — выделенное слово.
 * Шапка: обложка (heroImage или заглушка), заголовок title и вступление intro1 курсивом (необязательно).
 * endGlow — цвет лёгкого градиента в самом конце статьи, над нижним баром.
 * titleColor / titleGlow — цвет и свечение заголовка статьи (по умолчанию как на главной: #9DCBFF / #0033FF).
 */
export default function ArticleTemplate({ content, blocks, background, heroImage, titleColor, titleGlow, endGlow }) {
    const navigate = useNavigate();
    const { localizePath, isRu } = useLocale();
    const tr = (key) => (isRu ? content.ru[key] : content.en[key] ?? content.ru[key]) ?? '';

    const withLinks = (text) =>
        text.split(/(\[\[[^\]]+\]\]|\*\*[^*]+\*\*)/).map((part, i) =>
            part.startsWith('[[') ? (
                <span key={i} className={styles.futureLink}>
                    {part.slice(2, -2)}
                </span>
            ) : part.startsWith('**') ? (
                <strong key={i} className={styles.term}>
                    {part.slice(2, -2)}
                </strong>
            ) : (
                part
            )
        );

    const placeholderLabel = isRu ? 'Картинка' : 'Image';

    /** Столбики: **название** в начале текста становится заголовком столбика */
    const renderColumns = (keys, reactKey) => (
        <div key={reactKey} className={styles.columns} style={{ '--columns': keys.length }}>
            {keys.map((key) => {
                const [, name, text] = tr(key).match(/^\*\*(.+?)\*\*\s*(.*)$/s);
                return (
                    <div key={key} className={styles.pairItem}>
                        <Text variant="h3" color={ACCENT_COLOR}>{name}</Text>
                        <Text color={TEXT_COLOR}>{withLinks(text.charAt(0).toUpperCase() + text.slice(1))}</Text>
                    </div>
                );
            })}
        </div>
    );

    const renderBlock = (block, i) => {
        switch (block.type) {
            case 'p':
                return (
                    <MergedParagraph
                        key={i}
                        parts={block.keys.map((key) => withLinks(tr(key)))}
                        color={TEXT_COLOR}
                        className={styles.alignJustifiedText}
                    />
                );
            case 'h2':
                return (
                    <div key={i} id={block.id} className={`${styles.alignCenterText} ${styles.anchor}`}>
                        <Text variant="h2">{tr(block.key)}</Text>
                    </div>
                );
            case 'h3':
                return (
                    <div key={i} className={styles.subheading}>
                        <Text variant="h3" color={SUBHEADING_COLOR}>
                            {tr(block.key)}
                        </Text>
                    </div>
                );
            case 'list':
                return (
                    <ul
                        key={i}
                        className={block.targets ? styles.navList : styles.list}
                        // меню: сначала весь левый столбик, потом правый; лишний пункт — по центру внизу
                        style={block.targets && { '--nav-rows': Math.floor(block.keys.length / 2) }}
                    >
                        {block.keys.map((key, k) => {
                            const target = block.targets?.[k];
                            const text = target ? (
                                <span>{tr(key)}</span>
                            ) : (
                                <Text italic color={ACCENT_COLOR}>{withLinks(tr(key))}</Text>
                            );
                            return (
                                <li key={key}>
                                    {target ? (
                                        <a
                                            href={`#${target}`}
                                            className={styles.listLink}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                            }}
                                        >
                                            {text}
                                        </a>
                                    ) : (
                                        text
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                );
            case 'bullets':
                return (
                    <ul key={i} className={styles.bullets}>
                        {block.keys.map((key) => (
                            <li key={key}>
                                <Text color={TEXT_COLOR}>{withLinks(tr(key))}</Text>
                            </li>
                        ))}
                    </ul>
                );
            case 'columns':
                return renderColumns(block.keys, i);
            case 'clan':
                return (
                    <Fragment key={i}>
                        <div className={`${styles.alignCenterText} ${styles.clanTitle}`}>
                            <Text variant="h2" color={SUBHEADING_COLOR}>{tr(block.titleKey)}</Text>
                        </div>
                        <div className={styles.halfContainer}>
                            <Text italic color={ACCENT_COLOR} className={`${styles.alignCenterText} ${styles.balanced}`}>
                                {withLinks(tr(block.textKey))}
                            </Text>
                        </div>
                        <img src={block.src} alt="" className={styles.image} width={block.width} height={block.height} />
                        {renderColumns(block.keys)}
                    </Fragment>
                );
            case 'quote':
                return (
                    <div key={i} className={styles.halfContainer}>
                        <Text italic color={ACCENT_COLOR} className={styles.alignCenterText}>
                            {withLinks(tr(block.key))}
                        </Text>
                    </div>
                );
            case 'divider':
                return <Text key={i} color={ACCENT_COLOR} className={styles.alignCenterText} children="· ✦ · ✦ · ✦ ·" />;
            case 'line':
                return <hr key={i} className={styles.line} />;
            case 'image':
                return block.src ? (
                    <img key={i} src={block.src} alt="" className={styles.image} width={block.width} height={block.height} />
                ) : (
                    <div key={i} className={`${styles.placeholder} ${styles.imagePlaceholder}`}>
                        {block.label ?? placeholderLabel}
                    </div>
                );
            case 'pair':
                return (
                    <div key={i} className={styles.pair}>
                        {block.items.map((item) => (
                            <div key={item.titleKey} className={styles.pairItem}>
                                {item.src ? (
                                    <img src={item.src} alt="" className={styles.image} />
                                ) : (
                                    <div className={styles.placeholder}>{placeholderLabel}</div>
                                )}
                                <Text variant="h3" color={SUBHEADING_COLOR}>
                                    {tr(item.titleKey)}
                                </Text>
                                <Text color={TAB_COLOR} className={styles.pairText}>
                                    {withLinks(tr(item.textKey))}
                                </Text>
                            </div>
                        ))}
                    </div>
                );
            case 'switcher':
                return <Switcher key={i} tabs={block.tabs} tr={tr} isRu={isRu} placeholderLabel={placeholderLabel} />;
            case 'explore':
                return (
                    <Fragment key={i}>
                        <div className={styles.alignCenterText}>
                            <Text variant="h2">{tr('exploreTitle')}</Text>
                        </div>
                        <div className={styles.halfContainer}>
                            <Text color={TEXT_COLOR} className={styles.alignCenterText}>
                                {tr('exploreText')}
                            </Text>
                        </div>
                        <div className={styles.buttonWrapper}>
                            <Button onClick={() => navigate(localizePath('/articles'))}>{tr('backButton')}</Button>
                        </div>
                    </Fragment>
                );
            default:
                return null;
        }
    };

    return (
        <div
            className={`${styles.page} ${endGlow ? styles.pageWithGlow : ''}`}
            style={{
                ...(background && { '--article-bg': background }),
                ...(endGlow && { '--end-glow': endGlow }),
            }}
        >
            {!heroImage && (
                <div className={styles.heroPlaceholder}>{isRu ? 'Обложка статьи' : 'Article cover'}</div>
            )}
            {/* Обложка — фоном под заголовком: заголовок стоит на тёмной нижней части картинки */}
            <div
                className={`${styles.content} ${heroImage ? styles.contentOnCover : ''}`}
                style={heroImage ? { '--hero-image': `url(${heroImage})` } : undefined}
            >
                <div className={styles.alignCenterText}>
                    <Text
                        variant="h1"
                        className={styles.articleTitle}
                        style={{
                            ...(titleColor && { color: titleColor }),
                            ...(titleGlow && { textShadow: `0 0 30px ${titleGlow}` }),
                        }}
                    >
                        {tr('title')}
                    </Text>
                </div>
                {tr('intro1') && (
                    <div className={styles.halfContainer}>
                        <div className={styles.alignCenterText}>
                            <Text italic color={ACCENT_COLOR}>
                                {withLinks(tr('intro1'))}
                            </Text>
                        </div>
                    </div>
                )}
            </div>
            <div className={styles.main}>{blocks.map(renderBlock)}</div>
            {endGlow && <div className={styles.endGlowSpace} aria-hidden="true" />}
        </div>
    );
}

/** Картинка с переключателем: вкладки под картинкой, активная выделена цветом */
function Switcher({ tabs, tr, isRu, placeholderLabel }) {
    const [active, setActive] = useState(0);
    const current = tabs[active];
    return (
        <div className={styles.switcher}>
            {current.src ? (
                <img src={(!isRu && current.srcEn) || current.src} alt={tr(current.labelKey)} className={styles.image} />
            ) : (
                <div className={styles.placeholder}>
                    {placeholderLabel}: {tr(current.labelKey)}
                </div>
            )}
            <div className={styles.tabs} role="tablist">
                {tabs.map((tab, i) => (
                    <button
                        key={tab.labelKey}
                        type="button"
                        role="tab"
                        aria-selected={i === active}
                        className={styles.tab}
                        onClick={() => setActive(i)}
                    >
                        <Text variant="h3" color={i === active ? SUBHEADING_COLOR : TAB_COLOR}>
                            {tr(tab.labelKey)}
                        </Text>
                    </button>
                ))}
            </div>
        </div>
    );
}
