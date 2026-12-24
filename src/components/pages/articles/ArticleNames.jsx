import ArticleTemplate from './template/ArticleTemplate.jsx';
import { names } from '../../../content/articles/names.js';

/** Абзац: несколько ключей на ПК — один абзац, на телефоне — отдельные */
const p = (...keys) => ({ type: 'p', keys });
const h2 = (key, id) => ({ type: 'h2', key, id });
const h3 = (key) => ({ type: 'h3', key });
const bullets = (...keys) => ({ type: 'bullets', keys });
const divider = { type: 'divider' };
const picture = (name) => ({ type: 'image', src: `/images/article/names/${name}.webp`, width: 2000, height: 1185 });

/** Порядок блоков статьи «Происхождение имён виверн» (текст — в content/articles/names.js). Картинки — на тех же местах, что в первой версии статьи автора */
const blocks = [
    // Меню: клик прокручивает страницу к разделу (id у заголовков ниже)
    {
        type: 'list',
        keys: ['givenTitle', 'childhoodTitle', 'soulTitle', 'customsTitle', 'examplesTitle', 'lifeTitle'],
        targets: ['given-name', 'childhood', 'soul-name', 'customs', 'examples', 'through-life'],
    },

    divider,
    p('intro2', 'intro3'),
    bullets('introGiven', 'introSoul'),
    picture('two-names'),
    p('intro4'),

    divider,
    h2('givenTitle', 'given-name'),
    p('given1', 'given2'),
    p('given3', 'given4'),

    divider,
    h2('childhoodTitle', 'childhood'),
    p('childhood1', 'childhood2', 'childhood3'),
    picture('childhood'),
    p('childhood4'),

    divider,
    h2('soulTitle', 'soul-name'),
    p('soul1', 'soul2'),
    p('soul3', 'soul4'),
    { type: 'quote', key: 'soulQuote' },
    p('soul5', 'soul6'),

    divider,
    h2('customsTitle', 'customs'),
    p('customs1', 'customs2'),
    p('customs3'),

    divider,
    h2('examplesTitle', 'examples'),
    p('examples1'),
    h3('altumarTitle'),
    bullets('altumarGiven', 'altumarSoul', 'altumarMeaning', 'altumarShort'),
    p('altumarText'),
    h3('viridiTitle'),
    bullets('viridiGiven', 'viridiSoul', 'viridiMeaning'),
    p('viridiText'),
    picture('viridi-altumar'),
    h3('virmosTitle'),
    bullets('virmosGiven', 'virmosSoul', 'virmosMeaning'),
    h3('iterinastrisTitle'),
    bullets('iterinastrisGiven', 'iterinastrisSoul', 'iterinastrisMeaning', 'iterinastrisShort'),
    p('iterinastrisText'),
    picture('virmos-iterinastris'),
    h3('obskurusTitle'),
    bullets('obskurusGiven', 'obskurusSoul', 'obskurusCurrent'),
    p('obskurusText'),
    picture('obskurus'),

    divider,
    h2('lifeTitle', 'through-life'),
    p('life1', 'life2'),
    p('life3', 'life4'),

    divider,
    { type: 'explore' },
];

export default function ArticleNames() {
    return (
        <ArticleTemplate
            content={names}
            blocks={blocks}
            // обложки пока нет: когда появится — добавить heroImage и взять фон по её нижнему пикселю
            background="#1A2138"
            // цвет и свечение — как у карточки статьи в списке
            titleColor="#E2D4C1"
            titleGlow="#0051FF"
            endGlow="#373E70"
        />
    );
}
