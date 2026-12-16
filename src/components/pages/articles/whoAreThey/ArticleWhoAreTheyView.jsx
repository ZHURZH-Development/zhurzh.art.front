import { Fragment } from 'react';
import Text from '../../../common/Text.jsx';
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
    const paragraph = (key) => (
        <Text key={key} indent={28} color={'#DADCED'} className={styles.alignJustifiedText}>
            {withLinks(tr(key))}
        </Text>
    );
    const divider = <Text color={'#E6C196'} children={'· ✦ · ✦ · ✦ ·'} className={styles.alignCenterText}/>;

    // Разделы статьи: заголовок, абзацы и после какого абзаца стоит картинка
    const sections = [
        { title: 'appearanceTitle', paragraphs: ['appearance1', 'appearance2', 'appearance3', 'appearance4'], imageAfter: 1, image: 2 },
        { title: 'habitatTitle', paragraphs: ['habitat1', 'habitat2'], imageAfter: 0, image: 3 },
        { title: 'societyTitle', paragraphs: ['society1', 'society2', 'society3', 'society4'], imageAfter: 1, image: 4 },
        { title: 'relationsTitle', paragraphs: ['relations1', 'relations2', 'relations3', 'relations4'], imageAfter: 1, image: 5 },
        { title: 'cultureTitle', paragraphs: ['culture1', 'culture2', 'culture3', 'culture4'], imageAfter: 1, image: 6 },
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
                    {divider}
                    {paragraph('intro2')}
                    {paragraph('intro3')}
                    {paragraph('intro4')}

                    {sections.map((section) => (
                        <Fragment key={section.title}>
                            {divider}
                            <div className={styles.alignCenterText}>
                                <Text variant={'h2'} children={tr(section.title)}/>
                            </div>
                            {section.paragraphs.map((key, i) => (
                                <Fragment key={key}>
                                    {paragraph(key)}
                                    {i === section.imageAfter && (
                                        <img src={getImage(section.image)} alt="" className={styles.image}/>
                                    )}
                                </Fragment>
                            ))}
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

