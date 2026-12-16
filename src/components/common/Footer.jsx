import { Link } from 'react-router-dom';
import styles from '../../styles/common/Footer.module.css';
import Text from './Text.jsx';
import { useLocale } from '../../context/LocaleContext.jsx';
import { footerTranslations } from '../../locales/footer.js';

/** Один пункт меню: внутренняя ссылка (to) или внешняя (href, открывается в новой вкладке) */
function FooterLink({ to, href, label }) {
    const text = (
        <Text variant="body" color="#9599C3" className={styles.linkText}>
            {label}
        </Text>
    );
    if (to) {
        return (
            <Link to={to} className={styles.link}>
                {text}
            </Link>
        );
    }
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={styles.link}>
            {text}
        </a>
    );
}

/**
 * Общий нижний бар (футер) для всех страниц сайта:
 * навигационное меню, копирайт и юридический текст в самом низу.
 */
export default function Footer() {
    const { isRu, localizePath } = useLocale();
    const t = footerTranslations[isRu ? 'ru' : 'en'];

    const columns = [
        {
            title: t.mainTitle,
            links: [
                { label: t.readComic, to: localizePath('/comic/archive') },
            ],
        },
        {
            title: t.worldTitle,
            links: [
                { label: t.articles, to: localizePath('/articles') },
                { label: t.lore, href: 'https://www.patreon.com/collection/98091' },
                { label: t.adopt, href: 'https://www.patreon.com/collection/784035?view=expanded' },
            ],
        },
    ];

    return (
        <footer className={styles.footer}>
            <div className={styles.columns}>
                {columns.map((col) => (
                    <div key={col.title} className={styles.column}>
                        <Text variant="h3" className={styles.title}>
                            {col.title}
                        </Text>
                        {col.links.map((link) => (
                            <FooterLink key={link.label} {...link} />
                        ))}
                    </div>
                ))}
            </div>

            <div className={styles.bottom}>
                <Text variant="sign" className={styles.meta}>
                    {t.copyright}
                </Text>
                <Text variant="sign" className={styles.meta}>
                    {t.policies}
                </Text>
            </div>

            <div className={styles.legal}>
                {t.legal.map((paragraph) => (
                    <Text key={paragraph.slice(0, 24)} variant="sign" className={styles.legalText}>
                        {paragraph}
                    </Text>
                ))}
            </div>
        </footer>
    );
}
