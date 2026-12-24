import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SETTLE_MS = 2500;

/** Самый маленький элемент страницы с этим текстом (кроме меню, кнопок и подвала) */
function findByText(text) {
    return [...document.querySelectorAll('p, li, span, h2, h3')]
        .filter((el) => el.textContent.includes(text) && !el.closest('header, footer, a, button'))
        .sort((a, b) => a.textContent.length - b.textContent.length)[0];
}

/** Показывает найденное место по центру экрана и ненадолго подсвечивает его */
function revealPlace(el) {
    // текст внутри закрытой раскрывающейся кнопки — сначала открываем её
    [...document.querySelectorAll('button[aria-expanded="false"][aria-controls]')]
        .find((button) => document.getElementById(button.getAttribute('aria-controls'))?.contains(el))
        ?.click();

    // картинки выше догружаются и сдвигают текст — держим место, пока читатель сам не начал листать
    const stop = new AbortController();
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((type) =>
        window.addEventListener(type, () => stop.abort(), { passive: true, signal: stop.signal })
    );
    const place = () => !stop.signal.aborted && el.scrollIntoView({ block: 'center', behavior: 'instant' });
    place();
    const timer = setInterval(place, 100);
    const end = setTimeout(() => stop.abort(), SETTLE_MS);
    stop.signal.addEventListener('abort', () => clearInterval(timer));

    el.animate([{ backgroundColor: 'rgba(230, 193, 150, 0.35)' }, { backgroundColor: 'transparent' }], { duration: 3000, easing: 'ease-in' });

    return () => {
        clearTimeout(end);
        stop.abort();
    };
}

/**
 * При переходе на другую страницу открываем её с самого начала (сверху).
 * Из поиска библиотеки приходим сразу к нужному месту: state.find — начало абзаца статьи, #id — слово словарика.
 */
export default function ScrollToTop() {
    const { pathname, hash, state } = useLocation();
    const find = state?.find;

    useLayoutEffect(() => {
        const target = find ? findByText(find) : hash && document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) return revealPlace(target);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return undefined;
    }, [pathname, hash, find]);

    return null;
}
