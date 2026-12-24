import ArticleTemplate from './template/ArticleTemplate.jsx';
import { community } from '../../../content/articles/community.js';

const IMG = '/images/article/community';
const picture = (n) => ({ src: `${IMG}/picture-${n}.webp`, width: 2000, height: 1185 });
/** Абзац: несколько ключей на ПК — один абзац, на телефоне — отдельные */
const p = (...keys) => ({ type: 'p', keys });
const h2 = (key, id) => ({ type: 'h2', key, id });
const h3 = (key) => ({ type: 'h3', key });
const bullets = (...keys) => ({ type: 'bullets', keys });
/** Клан: название, короткое описание, картинка n и подразделения столбиками */
const clan = (name, n, ...groups) => ({
    type: 'clan',
    titleKey: `${name}Title`,
    textKey: name,
    ...picture(n),
    keys: groups.map((g) => name + g),
});
const line = { type: 'line' }; // тонкая линия между кланами
const divider = { type: 'divider' };
const image = (n) => ({ type: 'image', ...picture(n) });

/** Порядок блоков статьи «Общины» (текст — в content/articles/community.js) */
const blocks = [
    // Меню: клик прокручивает страницу к разделу (id у заголовков ниже)
    {
        type: 'list',
        keys: ['whatTitle', 'sizeTitle', 'nestsTitle', 'clansTitle', 'resourcesTitle', 'supplyTitle', 'shortageTitle', 'decisionsTitle', 'justiceTitle', 'cultureTitle'],
        targets: ['what-is-a-community', 'size-and-territory', 'circle-of-nests', 'clan-system', 'resources', 'sharing-resources', 'shortages', 'making-decisions', 'justice', 'culture'],
    },

    divider,
    h2('whatTitle', 'what-is-a-community'),
    p('what1', 'what2', 'what3'),
    image(1),
    h3('whyTitle'),
    p('why1'),
    image(2),

    divider,
    h2('sizeTitle', 'size-and-territory'),
    p('size1'),
    p('size2'),
    image(4),
    h3('bordersTitle'),
    p('borders1', 'borders2', 'borders3'),

    divider,
    h2('nestsTitle', 'circle-of-nests'),
    p('nests1'),
    image(3),
    p('nests2'),
    p('nests3'),

    divider,
    h2('clansTitle', 'clan-system'),
    image(5),
    p('clans1', 'clans2', 'clans3'),

    clan('hunters', 6, 'A', 'B'),
    line,
    clan('gatherers', 7, 'A', 'B'),
    line,
    clan('guardians', 8, 'A', 'B'),
    line,
    clan('heralds', 9, 'A', 'B'),
    line,
    clan('masters', 10, 'A', 'B', 'C'),
    line,
    clan('keepers', 11, 'A', 'B'),

    divider,
    h2('resourcesTitle', 'resources'),
    p('resources1'),
    image(12),
    p('resources2'),
    bullets('resAnimals', 'resPlants', 'resCorals', 'resWood', 'resBones', 'resMinerals', 'resGlass', 'resSalt'),
    p('resources3'),

    divider,
    h2('supplyTitle', 'sharing-resources'),
    p('supply1'),
    h3('foodTitle'),
    p('food1', 'food2'),
    image(13),
    h3('materialsTitle'),
    p('materials1'),

    divider,
    h2('shortageTitle', 'shortages'),
    p('shortage1'),
    h3('reformTitle'),
    p('reform1'),
    h3('tradeTitle'),
    p('trade1'),
    h3('moveTitle'),
    p('move1'),
    image(14),
    p('move2'),

    divider,
    h2('decisionsTitle', 'making-decisions'),
    p('decisions1', 'decisions2', 'decisions3'),
    h3('headsTitle'),
    p('heads1', 'heads2'),
    image(15),
    p('heads3', 'heads4'),

    divider,
    h2('justiceTitle', 'justice'),
    p('justice1', 'justice2'),
    h3('discordTitle'),
    p('discord1'),
    p('discord2', 'discord3'),
    h3('threatTitle'),
    p('threat1'),
    p('threat2', 'threat3', 'threat4'),
    h3('exileTitle'),
    p('exile1', 'exile2', 'exile3'),

    divider,
    h2('cultureTitle', 'culture'),
    p('culture1', 'culture2'),

    divider,
    { type: 'explore' },
];

export default function ArticleCommunity() {
    return (
        <ArticleTemplate
            content={community}
            blocks={blocks}
            background="#232835"
            heroImage={`${IMG}/cover.webp`}
            titleColor="#E2D4C1"
            titleGlow="#FF0004"
            endGlow="#373E70"
        />
    );
}
