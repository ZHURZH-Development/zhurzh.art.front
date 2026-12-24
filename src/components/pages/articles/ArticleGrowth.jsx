import ArticleTemplate from './template/ArticleTemplate.jsx';
import { growth } from '../../../content/articles/growth.js';

/** Абзац: несколько ключей на ПК — один абзац, на телефоне — отдельные */
const p = (...keys) => ({ type: 'p', keys });
const h2 = (key, id) => ({ type: 'h2', key, id });
const h3 = (key) => ({ type: 'h3', key });
const divider = { type: 'divider' };
const IMG = '/images/article/growth';
const image = (name) => ({ type: 'image', src: `${IMG}/${name}.webp` });

/** Порядок блоков статьи «Этапы роста и взросления» (текст — в content/articles/growth.js) */
const blocks = [
    divider,
    p('intro2', 'intro3'),
    // Меню: клик по стадии прокручивает страницу к её разделу (id у заголовков ниже)
    {
        type: 'list',
        keys: ['stage0', 'stage1', 'stage2', 'stage3', 'stage4', 'stage5', 'stage6', 'stage7', 'stage8'],
        targets: ['egg', 'hatchling', 'adolescent', 'young-adult', 'adult', 'mature-adult', 'elder', 'great-warden', 'ancient-patriarch'],
    },
    image('lineup'),

    divider,
    h2('eggTitle', 'egg'),
    p('egg1', 'egg2'),

    divider,
    h2('hatchlingTitle', 'hatchling'),
    image('hatchling'),
    h3('hatchlingEarlyTitle'),
    p('hatchlingEarly'),
    h3('hatchlingMiddleTitle'),
    p('hatchlingMiddle'),
    h3('hatchlingLateTitle'),
    p('hatchlingLate'),

    divider,
    h2('adolescentTitle', 'adolescent'),
    image('adolescent'),
    h3('adolescentEarlyTitle'),
    p('adolescentEarly'),
    h3('adolescentMiddleTitle'),
    p('adolescentMiddle'),
    h3('adolescentLateTitle'),
    p('adolescentLate'),

    divider,
    h2('youngTitle', 'young-adult'),
    image('young-adult'),
    h3('youngEarlyTitle'),
    p('youngEarly'),
    h3('youngLateTitle'),
    p('youngLate'),

    divider,
    h2('adultTitle', 'adult'),
    image('adult'),
    h3('adultEarlyTitle'),
    p('adultEarly'),
    h3('adultLateTitle'),
    p('adultLate'),

    divider,
    h2('matureTitle', 'mature-adult'),
    image('mature-adult'),
    h3('mature1Title'),
    p('mature1'),
    h3('mature2Title'),
    p('mature2'),
    h3('mature3Title'),
    p('mature3'),

    divider,
    h2('elderTitle', 'elder'),
    image('elder'),
    h3('elderEarlyTitle'),
    p('elderEarly'),
    h3('elderLateTitle'),
    p('elderLate'),

    divider,
    h2('wardenTitle', 'great-warden'),
    image('great-warden'),
    p('warden1', 'warden2'),

    divider,
    h2('patriarchTitle', 'ancient-patriarch'),
    image('ancient-patriarch'),
    p('patriarch1', 'patriarch2'),

    divider,
    { type: 'quote', key: 'conclusion' },
    { type: 'quote', key: 'moreInfo' },

    divider,
    { type: 'explore' },
];

export default function ArticleGrowth() {
    return (
        <ArticleTemplate
            content={growth}
            blocks={blocks}
            // фон = цвет нижнего края обложки, чтобы не было шва
            background="#221D2F"
            heroImage={`${IMG}/cover.webp`}
            titleColor="#E2D4C1"
            titleGlow="#FF0004"
            endGlow="#373E70"
        />
    );
}
