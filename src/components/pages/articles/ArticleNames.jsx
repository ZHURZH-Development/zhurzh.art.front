import ArticleTemplate from './template/ArticleTemplate.jsx';
import { names } from '../../../content/articles/names.js';

/** Абзац: несколько ключей на ПК — один абзац, на телефоне — отдельные */
const p = (...keys) => ({ type: 'p', keys });
const h2 = (key, id) => ({ type: 'h2', key, id });
const wyvernNames = (...items) => ({ type: 'expandables', items });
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
    // Сначала картинка, под ней кнопки с именами — в том же порядке, что виверны на картинке
    picture('viridi-altumar'),
    wyvernNames(
        { titleKey: 'viridiTitle', keys: ['viridiGiven', 'viridiSoul', 'viridiMeaning'], textKey: 'viridiText' },
        { titleKey: 'altumarTitle', keys: ['altumarGiven', 'altumarSoul', 'altumarMeaning', 'altumarShort'], textKey: 'altumarText' }
    ),
    picture('virmos-iterinastris'),
    wyvernNames(
        { titleKey: 'virmosTitle', keys: ['virmosGiven', 'virmosSoul', 'virmosMeaning'] },
        { titleKey: 'iterinastrisTitle', keys: ['iterinastrisGiven', 'iterinastrisSoul', 'iterinastrisMeaning', 'iterinastrisShort'] }
    ),
    p('iterinastrisText'),
    picture('obskurus'),
    wyvernNames({ titleKey: 'obskurusTitle', keys: ['obskurusGiven', 'obskurusSoul', 'obskurusCurrent'], textKey: 'obskurusText' }),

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
            // цвет нижнего края обложки, чтобы не было шва
            background="#0B1F31"
            heroImage="/images/article/names/cover.webp"
            // цвет и свечение — как у карточки статьи в списке
            titleColor="#E2D4C1"
            titleGlow="#0051FF"
            endGlow="#373E70"
        />
    );
}
