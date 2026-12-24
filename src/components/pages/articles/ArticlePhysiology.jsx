import ArticleTemplate from './template/ArticleTemplate.jsx';
import { physiology } from '../../../content/articles/physiology.js';

/** Абзац: несколько ключей на ПК — один абзац, на телефоне — отдельные */
const p = (...keys) => ({ type: 'p', keys });
const h2 = (key) => ({ type: 'h2', key });
const h3 = (key) => ({ type: 'h3', key });
const divider = { type: 'divider' };
const IMG = '/images/article/physiology';
const image = (name) => ({ type: 'image', src: name ? `${IMG}/${name}.webp` : undefined }); // без имени — серая заглушка

/** Порядок блоков статьи «Физиология» (текст — в content/articles/physiology.js) */
const blocks = [
    divider,
    p('intro2', 'intro3'),

    divider,
    h2('appearanceTitle'),
    p('appearance1', 'appearance2'),
    image('appearance'),
    p('appearance3', 'appearance4', 'appearance5'),

    divider,
    h2('colorTitle'),
    p('color1', 'color2'),
    image('color'),
    p('color3', 'color4', 'color5'),

    divider,
    h2('sizeTitle'),
    p('size1', 'size2', 'size3'),

    divider,
    h2('sensesTitle'),
    p('senses1', 'senses2', 'senses3'),

    divider,
    h2('waterTitle'),
    p('water1'),
    {
        type: 'pair',
        items: [
            { src: `${IMG}/pair-both.webp`, titleKey: 'breathingBothTitle', textKey: 'breathingBothText' },
            { src: `${IMG}/pair-gills.webp`, titleKey: 'breathingGillsTitle', textKey: 'breathingGillsText' },
        ],
    },
    p('water2', 'water3'),
    p('gills1', 'gills2', 'gills3'),

    divider,
    h2('musclesTitle'),
    p('muscles1'),
    {
        type: 'switcher',
        tabs: [
            { src: `${IMG}/skeleton.webp`, srcEn: `${IMG}/skeleton-en.webp`, labelKey: 'anatomySkeleton' },
            { src: `${IMG}/muscles.webp`, srcEn: `${IMG}/muscles-en.webp`, labelKey: 'anatomyMuscles' },
            { labelKey: 'anatomyReconstruction' }, // картинки пока нет — серая заглушка
        ],
    },
    p('muscles2', 'muscles3', 'muscles4'),

    divider,
    h2('pressureTitle'),
    p('pressure1', 'pressure2', 'pressure3'),

    divider,
    h2('needsTitle'),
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
