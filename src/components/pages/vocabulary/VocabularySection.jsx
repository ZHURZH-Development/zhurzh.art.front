import { Link, useParams } from 'react-router-dom';
import styles from '../../../styles/pages/VocabularyPage.module.css';
import Text from '../../common/Text.jsx';
import PageNotFound from '../PageNotFound.jsx';
import NavMenu from '../articles/template/NavMenu.jsx';
import { useLocale } from '../../../context/LocaleContext.jsx';
import { vocabulary } from '../../../content/vocabulary.js';
import { wordId } from '../../../content/search.js';
import { vocabularyWords } from '../../../content/vocabularyWords.js';

/** Раздел словарика (открытая книга): группы слов с пояснениями */
export default function VocabularySection() {
    const { section } = useParams();
    const { isRu, localizePath } = useLocale();
    const lang = isRu ? 'ru' : 'en';
    const book = vocabulary.books.find(({ id }) => id === section);
    if (!book) return <PageNotFound />;

    const t = vocabulary.text[lang];
    const groups = vocabularyWords[book.id] ?? [];
    const backLink = (
        <Link to={localizePath('/vocabulary')} className={styles.back}>
            ← {t.back}
        </Link>
    );

    return (
        <section className={styles.section} style={{ backgroundColor: book.background, '--book-accent': book.accent }}>
            <div className={styles.sectionInner}>
                {backLink}
                <Text variant="h1" className={styles.sectionTitle}>{book.title[lang]}</Text>
                {groups.length === 0 && <Text italic color="#E6C196">{t.inDevelopment}</Text>}
                {groups.length > 1 && (
                    <NavMenu items={groups.map((g) => ({ target: g.id, text: g.title[lang] }))} />
                )}
                {groups.map((group) => (
                    <div key={group.id} className={styles.group}>
                        <Text variant="h2" id={group.id} className={styles.groupTitle}>{group.title[lang]}</Text>
                        <dl className={styles.words}>
                            {group.words.map(([ru, en, noteRu, noteEn]) => (
                                <div key={en} id={wordId(en)} className={styles.word}>
                                    <dt>{isRu ? ru : en}</dt>
                                    {noteEn && <dd>{isRu ? noteRu : noteEn}</dd>}
                                </div>
                            ))}
                        </dl>
                    </div>
                ))}
                {groups.length > 0 && backLink}
            </div>
        </section>
    );
}
