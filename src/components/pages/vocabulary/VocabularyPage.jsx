import { Link } from 'react-router-dom';
import styles from '../../../styles/pages/VocabularyPage.module.css';
import LibrarySearch from './LibrarySearch.jsx';
import Text from '../../common/Text.jsx';
import { useLocale } from '../../../context/LocaleContext.jsx';
import { vocabulary } from '../../../content/vocabulary.js';

/** Библиотека: книги на полке, каждая ведёт в свой раздел словарика */
export default function VocabularyPage() {
    const { isRu, localizePath } = useLocale();
    const lang = isRu ? 'ru' : 'en';

    return (
        <section className={styles.page}>
            <div className={styles.searchStrip}>
                <LibrarySearch />
            </div>
            <div className={styles.scene} style={{ '--library-bg': `url(${vocabulary.background})` }}>
                <Text variant="h1" className={styles.title}>
                    {vocabulary.text[lang].title}
                </Text>
                <div className={styles.books}>
                    {vocabulary.books.map((book) => (
                        <Link key={book.id} to={localizePath(`/vocabulary/${book.id}`)} className={styles.book}>
                            <img src={book.image} alt="" width={559} height={698} />
                            <span className={styles.bookTitle}>{book.title[lang]}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
