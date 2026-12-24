import ArticleTemplate from './template/ArticleTemplate.jsx';
import { reproduction } from '../../../content/articles/reproduction.js';

/** Абзац: несколько ключей на ПК — один абзац, на телефоне — отдельные */
const p = (...keys) => ({ type: 'p', keys });
const h2 = (key, id) => ({ type: 'h2', key, id });
const h3 = (key) => ({ type: 'h3', key });
const divider = { type: 'divider' };
const IMG = '/images/article/reproduction';
const picture = (name) => ({ type: 'image', src: `${IMG}/${name}.webp`, width: 2000, height: 1185 });

/**
 * Порядок блоков статьи «Размножение и семья» (текст — в content/articles/reproduction.js).
 * Картинки стоят там же, где в первой версии статьи автора («Размножение_.pdf»).
 */
const blocks = [
    // Меню: клик прокручивает страницу к разделу (id у заголовков ниже)
    {
        type: 'list',
        keys: ['bondTitle', 'placeTitle', 'nestTitle', 'eggTitle', 'careTitle', 'birthTitle', 'skillsTitle', 'raisingTitle', 'maturityTitle', 'selfTitle'],
        targets: ['relation', 'nest-place', 'nest-building', 'egg', 'nest-care', 'hatching', 'first-skills', 'upbringing', 'maturity', 'independence'],
    },

    divider,
    p('intro2', 'intro3'),

    divider,
    h2('bondTitle', 'relation'),
    p('bond1'),
    picture('bond'),
    p('bond2', 'bond3'),
    p('bond4', 'bond5', 'bond6'),
    picture('malsinmari'),

    divider,
    h2('placeTitle', 'nest-place'),
    p('place1', 'place2'),
    picture('inheritance'),
    p('place3'),
    p('place4', 'place5'),

    divider,
    h2('nestTitle', 'nest-building'),
    p('nest1', 'nest2'),
    p('nest3', 'nest4'),
    picture('egg-danger'),
    p('nest5', 'nest6'),

    divider,
    h2('eggTitle', 'egg'),
    p('egg1', 'egg2'),
    p('egg3', 'egg4'),
    picture('egg-evolution'),
    h3('timeTitle'),
    p('time1', 'time2', 'time3', 'time4'),

    divider,
    h2('careTitle', 'nest-care'),
    p('care1'),
    { type: 'columns', keys: ['careGuarding', 'careHiding', 'careMixed'] },
    picture('nests'),
    p('care2', 'care3'),

    divider,
    h2('birthTitle', 'hatching'),
    p('birth1', 'birth2'),
    p('birth3', 'birth4', 'birth5'),
    picture('hatchling'),

    divider,
    h2('skillsTitle', 'first-skills'),
    p('skills1', 'skills2', 'skills3', 'skills4'),

    divider,
    h2('raisingTitle', 'upbringing'),
    p('raising1', 'raising2'),
    p('raising3', 'raising4'),

    divider,
    h2('maturityTitle', 'maturity'),
    p('maturity1', 'maturity2'),
    picture('grown-up'),
    p('maturity3', 'maturity4', 'maturity5'),

    divider,
    h2('selfTitle', 'independence'),
    p('self1', 'self2', 'self3'),

    divider,
    { type: 'explore' },
];

export default function ArticleReproduction() {
    return (
        <ArticleTemplate
            content={reproduction}
            blocks={blocks}
            // фон = цвет нижнего края обложки, чтобы не было шва
            background="#1D1A4D"
            heroImage={`${IMG}/cover.webp`}
            // цвет и свечение — как у карточки статьи в списке
            titleColor="#C3BDFF"
            titleGlow="#3700FF"
            endGlow="#373E70"
        />
    );
}
