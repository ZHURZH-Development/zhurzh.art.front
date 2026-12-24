import { Fragment } from 'react';
import styles from '../../../../styles/pages/article/MergedParagraph.module.css';
import Text from '../../../common/Text.jsx';

/**
 * Абзац статьи из одной или нескольких частей.
 * На ПК части идут подряд одним абзацем, на телефоне каждая — отдельным коротким абзацем.
 */
export default function MergedParagraph({ parts, color, className }) {
    return (
        <Text indent={28} color={color} className={className}>
            {parts.map((part, i) => (
                <Fragment key={i}>
                    {i > 0 && ' '}
                    <span className={styles.part}>{part}</span>
                </Fragment>
            ))}
        </Text>
    );
}
