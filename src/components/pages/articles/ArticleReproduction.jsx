import ArticleTemplate from './template/ArticleTemplate.jsx';
import { reproduction } from '../../../content/articles/reproduction.js';

/** Абзац: несколько ключей на ПК — один абзац, на телефоне — отдельные */
const p = (...keys) => ({ type: 'p', keys });
const h2 = (key, id) => ({ type: 'h2', key, id });
const h3 = (key) => ({ type: 'h3', key });
const divider = { type: 'divider' };
const IMG = '/images/article/reproduction';
const picture = (name) => ({ type: 'image', src: `${IMG}/${name}.webp`, width: 2000, height: 1185 });
const placeholder = (label) => ({ type: 'image', label }); // картинки пока нет — серая заглушка с подсказкой

/** Порядок блоков статьи «Размножение и семья» (текст — в content/articles/reproduction.js) */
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
    p('bond1', 'bond2'),
    picture('bond'),
    p('bond3', 'bond4'),
    p('bond5', 'bond6'),

    divider,
    h2('placeTitle', 'nest-place'),
    p('place1', 'place2', 'place3'),
    placeholder('Картинка: выбор места для гнезда'),
    p('place4', 'place5'),

    divider,
    h2('nestTitle', 'nest-building'),
    p('nest1', 'nest2'),
    picture('nests'),
    p('nest3', 'nest4'),
    p('nest5', 'nest6'),

    divider,
    h2('eggTitle', 'egg'),
    p('egg1', 'egg2'),
    placeholder('Картинка: яйцо и его созревание'),
    p('egg3', 'egg4'),
    h3('timeTitle'),
    p('time1', 'time2', 'time3', 'time4'),

    divider,
    h2('careTitle', 'nest-care'),
    p('care1'),
    picture('egg-danger'),
    { type: 'columns', keys: ['careGuarding', 'careHiding', 'careMixed'] },
    p('care2', 'care3'),

    divider,
    h2('birthTitle', 'hatching'),
    p('birth1', 'birth2'),
    picture('hatchling'),
    p('birth3', 'birth4', 'birth5'),

    divider,
    h2('skillsTitle', 'first-skills'),
    p('skills1', 'skills2', 'skills3', 'skills4'),

    divider,
    h2('raisingTitle', 'upbringing'),
    p('raising1', 'raising2'),
    placeholder('Картинка: воспитание детёнышей'),
    p('raising3', 'raising4'),

    divider,
    h2('maturityTitle', 'maturity'),
    p('maturity1', 'maturity2'),
    p('maturity3', 'maturity4', 'maturity5'),

    divider,
    h2('selfTitle', 'independence'),
    p('self1'),
    picture('independence'),
    p('self2', 'self3'),

    divider,
    { type: 'explore' },
];

export default function ArticleReproduction() {
    return (
        <ArticleTemplate
            content={reproduction}
            blocks={blocks}
            // фон = цвет нижнего края обложки, чтобы не было шва
            background="#2E1E48"
            heroImage={`${IMG}/cover.webp`}
            // цвет и свечение — как у карточки статьи в списке
            titleColor="#C3BDFF"
            titleGlow="#3700FF"
            endGlow="#373E70"
        />
    );
}
