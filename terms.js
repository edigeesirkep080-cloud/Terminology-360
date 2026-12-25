
const terms = [

    // 1. ФИЗИЧЕСКАЯ ГЕОГРАФИЯ

    {
        id: 1,
        category: "physical",
        kk: "Таулар",
        ru: "Горы",
        en: "Mountains"
    },
    {
        id: 2,
        category: "physical",
        kk: "Мұздық",
        ru: "Ледник",
        en: "Glacier"
    },
    {
        id: 3,
        category: "physical",
        kk: "Жанартау",
        ru: "Вулкан",
        en: "Volcano"
    },
    {
        id: 4,
        category: "physical",
        kk: "Жазық",
        ru: "Равнина",
        en: "Plain"
    },
    {
        id: 5,
        category: "physical",
        kk: "Өзен",
        ru: "Река",
        en: "River"
    },
    {
        id: 6,
        category: "physical",
        kk: "Көл",
        ru: "Озеро",
        en: "Lake"
    },
    {
        id: 7,
        category: "physical",
        kk: "Шөл",
        ru: "Пустыня",
        en: "Desert"
    },
    {
        id: 8,
        category: "physical",
        kk: "Аңғар",
        ru: "Долина",
        en: "Valley"
    },
    {
        id: 9,
        category: "physical",
        kk: "Сарқырама",
        ru: "Водопад",
        en: "Waterfall"
    },
    {
        id: 10,
        category: "physical",
        kk: "Түбек",
        ru: "Полуостров",
        en: "Peninsula"
    },

    // 2. ГЕОГРАФИЧЕСКИЕ ПРОЦЕССЫ

    {
        id: 11,
        category: "processes",
        kk: "Климат",
        ru: "Климат",
        en: "Climate"
    },
    {
        id: 12,
        category: "processes",
        kk: "Атмосфера",
        ru: "Атмосфера",
        en: "Atmosphere"
    },
    {
        id: 13,
        category: "processes",
        kk: "Гидросфера",
        ru: "Гидросфера",
        en: "Hydrosphere"
    },
    {
        id: 14,
        category: "processes",
        kk: "Биосфера",
        ru: "Биосфера",
        en: "Biosphere"
    },
    {
        id: 15,
        category: "processes",
        kk: "Литосфера",
        ru: "Литосфера",
        en: "Lithosphere"
    },
    {
        id: 16,
        category: "processes",
        kk: "Эрозия",
        ru: "Эрозия",
        en: "Erosion"
    },
    {
        id: 17,
        category: "processes",
        kk: "Шөгінді",
        ru: "Осадок",
        en: "Sediment"
    },
    {
        id: 18,
        category: "processes",
        kk: "Жер сілкінісі",
        ru: "Землетрясение",
        en: "Earthquake"
    },
    {
        id: 19,
        category: "processes",
        kk: "Толқын",
        ru: "Волна",
        en: "Wave"
    },
    {
        id: 20,
        category: "processes",
        kk: "Жауын-шашын",
        ru: "Осадки",
        en: "Precipitation"
    },

    // 3. ТУРИЗМ

    {
        id: 21,
        category: "tourism",
        kk: "Туризм",
        ru: "Туризм",
        en: "Tourism"
    },
    {
        id: 22,
        category: "tourism",
        kk: "Экскурсия",
        ru: "Экскурсия",
        en: "Excursion"
    },
    {
        id: 23,
        category: "tourism",
        kk: "Туристік маршрут",
        ru: "Туристический маршрут",
        en: "Tourist route"
    },
    {
        id: 24,
        category: "tourism",
        kk: "Гид",
        ru: "Гид",
        en: "Tour guide"
    },
    {
        id: 25,
        category: "tourism",
        kk: "Қонақүй",
        ru: "Гостиница",
        en: "Hotel"
    },
    {
        id: 26,
        category: "tourism",
        kk: "Кемпинг",
        ru: "Кемпинг",
        en: "Camping"
    },
    {
        id: 27,
        category: "tourism",
        kk: "Экологиялық туризм",
        ru: "Экологический туризм",
        en: "Ecotourism"
    },
    {
        id: 28,
        category: "tourism",
        kk: "Мәдени туризм",
        ru: "Культурный туризм",
        en: "Cultural tourism"
    },
    {
        id: 29,
        category: "tourism",
        kk: "Инфрақұрылым",
        ru: "Инфраструктура",
        en: "Infrastructure"
    },
    {
        id: 30,
        category: "tourism",
        kk: "Туристік ресурс",
        ru: "Туристический ресурс",
        en: "Tourism resource"
    },

    // 4. РЕКРЕАЦИЯ ЖӘНЕ ТАБИҒАТТЫ ҚОРҒАУ

    {
        id: 31,
        category: "recreation",
        kk: "Қорық",
        ru: "Заповедник",
        en: "Nature reserve"
    },
    {
        id: 32,
        category: "recreation",
        kk: "Ұлттық парк",
        ru: "Национальный парк",
        en: "National park"
    },
    {
        id: 33,
        category: "recreation",
        kk: "Рекреация",
        ru: "Рекреация",
        en: "Recreation"
    },
    {
        id: 34,
        category: "recreation",
        kk: "Ландшафт",
        ru: "Ландшафт",
        en: "Landscape"
    },
    {
        id: 35,
        category: "recreation",
        kk: "Табиғи мұра",
        ru: "Природное наследие",
        en: "Natural heritage"
    },
    {
        id: 36,
        category: "recreation",
        kk: "Биоалуантүрлілік",
        ru: "Биоразнообразие",
        en: "Biodiversity"
    },
    {
        id: 37,
        category: "recreation",
        kk: "Қоршаған орта",
        ru: "Окружающая среда",
        en: "Environment"
    },
    {
        id: 38,
        category: "recreation",
        kk: "Тұрақты туризм",
        ru: "Устойчивый туризм",
        en: "Sustainable tourism"
    },
    {
        id: 39,
        category: "recreation",
        kk: "Табиғатты қорғау",
        ru: "Охрана природы",
        en: "Nature conservation"
    },
    {
        id: 40,
        category: "recreation",
        kk: "Географиялық карта",
        ru: "Географическая карта",
        en: "Geographic map"
    }

];

console.log("Терминов загружено:", terms.length);
