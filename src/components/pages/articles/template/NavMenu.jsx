import styles from '../../../../styles/pages/article/ArticleTemplate.module.css';

const SCROLL_MS = 700;

/**
 * Плавная прокрутка к заголовку. Своя, а не scrollIntoView({ behavior: 'smooth' }): та
 * при проверке иногда не доезжала до раздела. Цель пересчитывается на каждом кадре — если картинка выше догрузилась, не промахнёмся.
 */
function scrollToHeading(el) {
    if (!el) return;
    const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    const targetY = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        return Math.min(max, window.scrollY + el.getBoundingClientRect().top - offset);
    };
    const jump = (top) => window.scrollTo({ top, behavior: 'instant' });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        jump(targetY());
        return;
    }

    // читатель сам начал листать — не мешаем
    const stop = new AbortController();
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((type) =>
        window.addEventListener(type, () => stop.abort(), { passive: true, signal: stop.signal })
    );

    const from = window.scrollY;
    const start = performance.now();
    const step = (now) => {
        if (stop.signal.aborted) return;
        const t = Math.min(1, Math.max(0, (now - start) / SCROLL_MS));
        const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
        jump(from + (targetY() - from) * eased);
        if (t < 1) requestAnimationFrame(step);
        else stop.abort();
    };
    requestAnimationFrame(step);
    // подстраховка: если браузер занят и кадры пропали, всё равно оказываемся у заголовка
    setTimeout(() => {
        if (stop.signal.aborted) return;
        stop.abort();
        jump(targetY());
    }, SCROLL_MS + 100);
}

/**
 * Оглавление статьи: плоские кнопки в два столбика (на телефоне — в один), клик прокручивает к разделу.
 * items = [{ target: id заголовка, text }, …]. Сначала весь левый столбик, потом правый; лишний пункт — по центру внизу.
 */
export default function NavMenu({ items }) {
    return (
        <ul className={styles.navList} style={{ '--nav-rows': Math.floor(items.length / 2) }}>
            {items.map(({ target, text }) => (
                <li key={target}>
                    <a
                        href={`#${target}`}
                        className={styles.listLink}
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToHeading(document.getElementById(target));
                        }}
                    >
                        <span>{text}</span>
                    </a>
                </li>
            ))}
        </ul>
    );
}
