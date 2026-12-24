const STORAGE = 'https://storage.yandexcloud.net/zhurzh/articles/main';

/**
 * `title` / `description` — русская версия (/ru/articles), `titleEn` / `descriptionEn` — английская (/articles).
 * `inDevelopment: true` — статьи ещё нет: карточка не кликается, под названием надпись [IN DEVELOPMENT].
 * Когда статья готова, просто убрать эту строку.
 * Listing cards: `image` / `imageMobile` may differ; mobile falls back to desktop when omitted.
 */
export const articlesListing = [
    {
        id: 'whoAreThey',
        titleEn: 'Deep Sea Wyverns',
        descriptionEn: 'General characteristics, appearance, lifestyle, and habitat.',
        title: 'Глубоководные виверны',
        description:
            'Общая характеристика, внешность, устройство жизни, обитание.',
        image: '/images/articles/cards/deep-sea-wyverns.webp',
        // верхние 32 из 392 px картинки прозрачные: рога выступают над карточкой
        imageOverhang: 32 / 392,
        imageMobile: `${STORAGE}/who%20are%20they.png`,
        path: '/articles/whoAreThey',
        textColor: '#94DFFF',
        titleGlow: '0 0 28px #0033ff',
        textAlign: 'left',
    },
    {
        id: 'physiology',
        titleEn: 'Wyvern Physiology',
        descriptionEn: 'Body structure, respiratory system, scale coloration, and diet.',
        title: 'Физиология виверн',
        description:
            'Строение тела, дыхательная система, органы чувств и психика.',
        image: '/images/articles/cards/physiology.webp',
        imageOverhang: 32 / 392,
        imageMobile: `${STORAGE}/physiology.png`,
        path: '/articles/physiology',
        textColor: '#E2D4C1',
        titleGlow: '0 0 28px #FF0004',
        textAlign: 'right',
    },
    {
        id: 'reproduction',
        titleEn: 'Reproduction and Family',
        descriptionEn: 'Finding a mate, nests, birth of offspring, upbringing, and hierarchies.',
        title: 'Размножение и семья',
        description:
            'Поиск партнера, гнезда, рождение потомства, воспитание иерархий.',
        image: '/images/articles/cards/reproduction.webp',
        imageOverhang: 32 / 392,
        imageMobile: `${STORAGE}/reproductive.png`,
        path: '/articles/reproduction',
        textColor: '#C3BDFF',
        titleGlow: '0 0 28px #3700FF',
        textAlign: 'left',
    },
    {
        id: 'names',
        titleEn: 'The Origin of Wyvern Names',
        descriptionEn: 'How wyverns choose their names and what these names mean to them and their culture.',
        title: 'Происхождение имен виверн',
        description:
            'Как виверны выбирают имя, и что оно значит для них и их культуры.',
        image: '/images/articles/cards/names.webp',
        imageOverhang: 32 / 392,
        imageMobile: `${STORAGE}/names.png`,
        path: '/articles/names',
        textColor: '#E2D4C1',
        titleGlow: '0 0 28px #0051FF',
        textAlign: 'right',
    },
    {
        id: 'growth',
        titleEn: 'Growth Stages and Maturity',
        descriptionEn: 'How long wyverns live and what happens at each stage of their development.',
        title: 'Этапы роста и взросление',
        description:
            'сколько живут виверны и что происходит на этапах взросления.',
        image: '/images/articles/cards/growth.webp',
        imageOverhang: 32 / 392,
        imageMobile: `${STORAGE}/growth.png`,
        path: '/articles/growth',
        textColor: '#E2D4C1',
        titleGlow: '0 0 28px #FF0004',
        textAlign: 'left',
    },
    {
        id: 'community',
        titleEn: 'Wyvern Communities',
        descriptionEn: 'The structure of wyvern society, its laws, and the dialects of their world.',
        title: 'Устройство общин виверн',
        description:
            'структура вивернового сообщества, законы и диалекты мира.',
        image: '/images/articles/cards/community.webp',
        imageOverhang: 32 / 392,
        imageMobile: `${STORAGE}/communities.png`,
        path: '/articles/community',
        textColor: '#E2D4C1',
        titleGlow: '0 0 28px #FF0004',
        textAlign: 'right',
    },
    {
        id: 'oceanDangers',
        inDevelopment: true,
        titleEn: 'Dangers of the Ocean',
        title: 'Опасности океана',
        image: '/images/articles/cards/ocean-dangers.webp',
        imageOverhang: 32 / 392,
        imageMobile: `${STORAGE}/dangerous.png`,
        path: '/articles/ocean-dangers',
        textColor: '#E2D4C1',
        titleGlow: '0 0 28px #FF0004',
        textAlign: 'left',
    },
    {
        id: 'virpulis',
        inDevelopment: true,
        titleEn: 'Virpulis and the Wyverns',
        title: 'Вирпулис и секрет виверн',
        image: '/images/articles/cards/virpulis.webp',
        imageOverhang: 32 / 392,
        imageMobile: `${STORAGE}/virpulis.png`,
        path: '/articles/virpulis',
        textColor: '#E2D4C1',
        titleGlow: '0 0 28px #FF0004',
        textAlign: 'right',
    },
];
