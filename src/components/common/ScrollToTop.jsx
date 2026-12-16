import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** При переходе на другую страницу открываем её с самого начала (сверху). */
export default function ScrollToTop() {
    const { pathname } = useLocation();

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname]);

    return null;
}
