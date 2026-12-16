import ArticleTemplate from './template/ArticleTemplate.jsx';
import { growth } from '../../../content/articles/growth.js';

const p = (key) => ({ type: 'p', key });
const h2 = (key) => ({ type: 'h2', key });
const h3 = (key) => ({ type: 'h3', key });
const divider = { type: 'divider' };
// Картинки пока не готовы — серые заглушки с подписью, где какая будет
const image = (label) => ({ type: 'image', label });

/** Порядок блоков статьи «Этапы роста и взросления» (текст — в content/articles/growth.js) */
const blocks = [
    divider,
    p('intro2'),
    p('intro3'),
    { type: 'list', keys: ['stage0', 'stage1', 'stage2', 'stage3', 'stage4', 'stage5', 'stage6', 'stage7', 'stage8'] },
    image('Все стадии роста рядом (от яйца до патриарха)'),

    divider,
    h2('eggTitle'),
    image('Яйцо'),
    p('egg1'),
    p('egg2'),

    divider,
    h2('hatchlingTitle'),
    image('Детёныш'),
    h3('hatchlingEarlyTitle'),
    p('hatchlingEarly'),
    h3('hatchlingMiddleTitle'),
    p('hatchlingMiddle'),
    h3('hatchlingLateTitle'),
    p('hatchlingLate'),

    divider,
    h2('adolescentTitle'),
    image('Подросток'),
    h3('adolescentEarlyTitle'),
    p('adolescentEarly'),
    h3('adolescentMiddleTitle'),
    p('adolescentMiddle'),
    h3('adolescentLateTitle'),
    p('adolescentLate'),

    divider,
    h2('youngTitle'),
    image('Юный взрослый'),
    h3('youngEarlyTitle'),
    p('youngEarly'),
    h3('youngLateTitle'),
    p('youngLate'),

    divider,
    h2('adultTitle'),
    image('Взрослый'),
    h3('adultEarlyTitle'),
    p('adultEarly'),
    h3('adultLateTitle'),
    p('adultLate'),

    divider,
    h2('matureTitle'),
    image('Глубоко взрослый'),
    h3('mature1Title'),
    p('mature1'),
    h3('mature2Title'),
    p('mature2'),
    h3('mature3Title'),
    p('mature3'),

    divider,
    h2('elderTitle'),
    image('Пожилой'),
    h3('elderEarlyTitle'),
    p('elderEarly'),
    h3('elderLateTitle'),
    p('elderLate'),

    divider,
    h2('wardenTitle'),
    image('Великий страж'),
    p('warden1'),
    p('warden2'),

    divider,
    h2('patriarchTitle'),
    image('Древний патриарх'),
    p('patriarch1'),
    p('patriarch2'),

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
            background="#272332"
            titleColor="#E2D4C1"
            titleGlow="#FF0004"
            endGlow="#373E70"
        />
    );
}
