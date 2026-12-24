import { useId, useState } from 'react';
import styles from '../../../../styles/pages/article/ArticleTemplate.module.css';

/** Кнопка с раскрывающимся текстом */
function Expandable({ title, children }) {
    const [open, setOpen] = useState(false);
    const id = useId();
    return (
        <div className={styles.expandable}>
            <button
                type="button"
                className={`${styles.listLink} ${styles.expandButton}`}
                aria-expanded={open}
                aria-controls={id}
                onClick={() => setOpen(!open)}
            >
                {title}
                <svg className={styles.expandArrow} width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
                    <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
            </button>
            <div id={id} className={`${styles.expandPanel} ${open ? styles.expandPanelOpen : ''}`}>
                <div className={styles.expandContent}>{children}</div>
            </div>
        </div>
    );
}

/** Кнопки с раскрывающимся текстом в ряд (на телефоне — друг под другом); каждая открывается отдельно */
export default function Expandables({ items }) {
    return (
        <div className={styles.expandables} style={{ '--columns': items.length }}>
            {items.map(({ title, content }) => (
                <Expandable key={title} title={title}>{content}</Expandable>
            ))}
        </div>
    );
}
