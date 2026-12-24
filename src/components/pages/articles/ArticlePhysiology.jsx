import ArticleTemplate from './template/ArticleTemplate.jsx';
import { physiology } from '../../../content/articles/physiology.js';

/** Абзац: несколько ключей на ПК — один абзац, на телефоне — отдельные */
const p = (...keys) => ({ type: 'p', keys });
const h2 = (key, id) => ({ type: 'h2', key, id });
const h3 = (key) => ({ type: 'h3', key });
const divider = { type: 'divider' };
const IMG = '/images/article/physiology';
const image = (name) => ({ type: 'image', src: name ? `${IMG}/${name}.webp` : undefined, width: 2000, height: 1185 }); // без имени — серая заглушка

/** Порядок блоков статьи «Физиология» (текст — в content/articles/physiology.js) */
const blocks = [
    // Меню: клик прокручивает страницу к разделу (id у заголовков ниже)
    {
        type: 'list',
        keys: ['appearanceTitle', 'colorTitle', 'sizeTitle', 'sensesTitle', 'waterTitle', 'musclesTitle', 'pressureTitle', 'needsTitle'],
        targets: ['appearance', 'coloration', 'size', 'senses', 'water-or-land', 'muscles', 'pressure', 'needs'],
    },

    divider,
    p('intro2', 'intro3'),

    divider,
    h2('appearanceTitle', 'appearance'),
    p('appearance1', 'appearance2'),
    image('appearance'),
    p('appearance3', 'appearance4', 'appearance5'),

    divider,
    h2('colorTitle', 'coloration'),
    p('color1', 'color2'),
    image('color'),
    p('color3', 'color4', 'color5'),

    divider,
    h2('sizeTitle', 'size'),
    p('size1', 'size2', 'size3'),

    divider,
    h2('sensesTitle', 'senses'),
    p('senses1', 'senses2', 'senses3'),

    divider,
    h2('waterTitle', 'water-or-land'),
    p('water1'),
    {
        type: 'pair',
        items: [
            { src: `${IMG}/pair-both.webp`, width: 2000, height: 1374, titleKey: 'breathingBothTitle', textKey: 'breathingBothText' },
            { src: `${IMG}/pair-gills.webp`, width: 2000, height: 1374, titleKey: 'breathingGillsTitle', textKey: 'breathingGillsText' },
        ],
    },
    p('water2', 'water3'),
    p('gills1', 'gills2', 'gills3'),

    divider,
    h2('musclesTitle', 'muscles'),
    p('muscles1'),
    {
        type: 'switcher',
        tabs: [
            { src: `${IMG}/skeleton.webp`, srcEn: `${IMG}/skeleton-en.webp`, width: 2000, height: 1238, labelKey: 'anatomySkeleton' },
            { src: `${IMG}/muscles.webp`, srcEn: `${IMG}/muscles-en.webp`, width: 2000, height: 1238, labelKey: 'anatomyMuscles' },
            { labelKey: 'anatomyReconstruction' }, // картинки пока нет — серая заглушка
        ],
    },
    p('muscles2', 'muscles3', 'muscles4'),

    divider,
    h2('pressureTitle', 'pressure'),
    p('pressure1', 'pressure2', 'pressure3'),

    divider,
    h2('needsTitle', 'needs'),
    p('needs1'),
    h3('foodTitle'),
    p('food1'),
    image('food'),
    p('food2', 'drink1'),
    h3('sleepTitle'),
    p('sleep1'),

    divider,
    { type: 'explore' },
];

// Фон #221D2F — цвет нижнего края обложки, чтобы переход от картинки был без шва
export default function ArticlePhysiology() {
    return (
        <ArticleTemplate
            content={physiology}
            blocks={blocks}
            background="#221D2F"
            heroImage={`${IMG}/cover.webp`}
            titleColor="#E2D4C1"
            titleGlow="#FF0004"
            endGlow="#373E70"
        />
    );
}
