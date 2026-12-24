import { Fragment } from 'react';
import Text from '../../../common/Text.jsx';
import MergedParagraph from '../template/MergedParagraph.jsx';
import NavMenu from '../template/NavMenu.jsx';
import Button from '../../../common/Button.jsx';
import { useNavigate } from 'react-router-dom';
import { useLocale } from '../../../../context/LocaleContext.jsx';
import { whoAreThey } from '../../../../content/articles/whoAreThey.js';

export default function ArticleWhoAreTheyView({ styles, getImage }) {
    const navigate = useNavigate();
    const { localizePath, isRu } = useLocale();
    // Текст статьи: русский всегда есть; английский — там, где уже переведён (иначе показываем русский)
    const tr = (key) => (isRu ? whoAreThey.ru[key] : whoAreThey.en[key] ?? whoAreThey.ru[key]);
    // [[текст]] в тексте статьи — будущая ссылка на другую статью: пока только выделяем цветом
    const withLinks = (text) =>
        text.split(/(\[\[[^\]]+\]\])/).map((part, i) =>
            part.startsWith('[[') ? (
                <span key={i} className={styles.futureLink}>{part.slice(2, -2)}</span>
            ) : (
                part
            )
        );
    // Несколько ключей: на ПК — один абзац, на телефоне — отдельные
    const paragraph = (keys) => (
        <MergedParagraph
            parts={keys.map((key) => withLinks(tr(key)))}
            color={'#DADCED'}
            className={styles.alignJustifiedText}
        />
    );
    const divider = <Text color={'#E6C196'} children={'· ✦ · ✦ · ✦ ·'} className={styles.alignCenterText}/>;

    // Разделы статьи: id для меню, заголовок, текст до картинки, картинка (size держит место, пока она грузится), текст после
    const sections = [
        { id: 'appearance', size: [966, 574], title: 'appearanceTitle', before: ['appearance1', 'appearance2'], after: ['appearance3', 'appearance4'], image: 2 },
        { id: 'habitat', size: [964, 380], title: 'habitatTitle', before: ['habitat1'], after: ['habitat2'], image: 3 },
        { id: 'society', size: [964, 603], title: 'societyTitle', before: ['society1', 'society2'], after: ['society3', 'society4'], image: 4 },
        { id: 'relations', size: [946, 591], title: 'relationsTitle', before: ['relations1', 'relations2'], after: ['relations3', 'relations4'], image: 5 },
        { id: 'culture', size: [964, 380], title: 'cultureTitle', before: ['culture1', 'culture2'], after: ['culture3', 'culture4'], image: 6 },
    ];

    return (
        <>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.alignCenterText}>
                        <Text variant={'h1'} className={styles.articleTitle} children={tr('title')}/>
                    </div>
                    <div className={styles.halfContainer}>
                        <div className={styles.alignCenterText}>
                            <Text italic={true} color={'#E6C196'} children={tr('intro1')}/>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.wrap}>
                <div className={styles.main}>
                    <NavMenu items={sections.map(({ id, title }) => ({ target: id, text: tr(title) }))} />

                    {divider}
                    {paragraph(['intro2', 'intro3', 'intro4'])}

                    {sections.map((section) => (
                        <Fragment key={section.title}>
                            {divider}
                            <div id={section.id} className={`${styles.alignCenterText} ${styles.anchor}`}>
                                <Text variant={'h2'} children={tr(section.title)}/>
                            </div>
                            {paragraph(section.before)}
                            <img src={getImage(section.image)} alt="" className={styles.image}
                                 width={section.size[0]} height={section.size[1]}/>
                            {paragraph(section.after)}
                        </Fragment>
                    ))}

                    <img src={getImage(7)} alt="" className={styles.image}/>

                    {divider}

                    <div className={styles.alignCenterText}>
                        <Text variant={'h2'} children={tr('exploreTitle')}/>
                    </div>
                    <div className={styles.halfContainer}>
                        <Text color={'#DADCED'} className={styles.alignCenterText}
                              children={tr('exploreText')}/>
                    </div>
                    <div className={styles.buttonWrapper}>
                        <Button
                            onClick={() => navigate(localizePath('/articles'))}
                            children={tr('categoriesButton')}
                        />
                    </div>
                </div>
                {/* Место под лёгким градиентом в конце статьи (сам градиент — фон .wrap) */}
                <div className={styles.endGlowSpace} aria-hidden="true" />
            </div>
        </>
    )
}

