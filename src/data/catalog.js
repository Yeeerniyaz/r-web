export const WHATSAPP_PHONE = '77089321854';
export const PHONE_DISPLAY = '+7 708 932 18 54';
export const PHONE_HREF = 'tel:+77089321854';
export const TIKTOK_URL = 'https://www.tiktok.com/@royal.banners';
export const INSTAGRAM_URL = 'https://instagram.com/royal.banners.almaty';

export const LANGS = ['ru', 'kk', 'en'];
export const LANG_LABELS = { ru: 'RU', kk: 'ҚАЗ', en: 'EN' };

export function buildWhatsAppUrl(message) {
  const base = `https://wa.me/${WHATSAPP_PHONE}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const CONTENT = {
  ru: {
    meta: {
      title: 'Royal Banners — Наружная реклама и вывески в Алматы',
    },
    brand: {
      city: 'АЛМАТЫ · ЦЕХ',
      railNote: 'Алматы · Собственный цех · Цены в WhatsApp',
      railWaBtn: 'Рассчитать в WhatsApp',
      railWaMsg: 'Здравствуйте! Подскажите, пожалуйста, стоимость изготовления наружной рекламы.',
      mobileWaMsg: 'Здравствуйте! Хочу узнать стоимость вывески или баннера.',
      navAria: 'Навигация по сайту Royal Banners',
      mobileNavAria: 'Разделы',
      heroAria: 'Ключевые условия',
      contrastAria: 'Дневные и ночные конструкции',
      filterAria: 'Фильтр видео по категориям',
      langAria: 'Выбор языка',
    },
    nav: [
      { id: 'overview', num: '01', label: 'Производство' },
      { id: 'services', num: '02', label: 'Каталог услуг' },
      { id: 'videos', num: '03', label: 'Видео работ' },
      { id: 'quote', num: '04', label: 'Расчёт цены' },
      { id: 'process', num: '05', label: 'Этапы заказа' },
      { id: 'faq', num: '06', label: 'Вопросы' },
    ],
    hero: {
      eyebrow: 'НАРУЖНАЯ РЕКЛАМА ПОЛНОГО ЦИКЛА · АЛМАТЫ',
      title: 'Заметные вывески для бизнеса днём и ночью',
      lead: 'Изготавливаем баннеры, световые лайтбоксы IP67, фасадные вывески, объемные 3D-буквы и сварные металлокаркасы в собственном цеху без посредников. Точную стоимость рассчитываем напрямую в WhatsApp по размерам и фото фасада.',
      ctaWa: 'Узнать цену в WhatsApp',
      ctaWaMsg: 'Здравствуйте! Нужен расчёт стоимости наружной рекламы в Алматы.',
      ctaVideos: 'Смотреть видео работ (6)',
      pauseVideo: 'Пауза фона',
      playVideo: 'Воспроизвести фон',
      kpis: [
        { label: 'СРОК ПРОИЗВОДСТВА', value: '1–5 ДНЕЙ' },
        { label: 'ПРОИЗВОДСТВО', value: 'СОБСТВЕННЫЙ ЦЕХ' },
        { label: 'МОНТАЖ', value: 'ПОД КЛЮЧ В АЛМАТЫ' },
        { label: 'РАСЧЁТ ЦЕНЫ', value: 'ТОЛЬКО В WHATSAPP' },
      ],
    },
    trust: {
      clientsLabel: 'НАМ ДОВЕРЯЮТ В АЛМАТЫ',
      clients: ['Kinoplexx', 'Corona', 'Déjàvu'],
      casesLink: 'Смотреть реальные кейсы →',
      payLabel: 'УДОБНАЯ ОПЛАТА',
      payments: ['Kaspi Pay / QR', 'Безнал для ТОО (ЭСФ, АВР)', 'Работаем по договору'],
    },
    contrast: {
      day: {
        kicker: 'ДНЕВНОЙ ФАСАД · СОБСТВЕННЫЙ ЦЕХ',
        title: 'Баннеры, композитные фризы, витрины и каркасы',
        desc: 'Чёткая широкоформатная печать на литом баннере и сетке, аккуратная оклейка стёкол и сварные металлокаркасы с антикоррозийной грунтовкой под климат Алматы.',
        caption: 'УФ-печать, фрезеровка ЧПУ и сборка конструкций в цеху',
        alt: 'Цех изготовления наружной рекламы Royal Banners с широкоформатным принтером и станком ЧПУ',
      },
      night: {
        kicker: 'НОЧНАЯ ПОДСВЕТКА · LED IP67',
        title: 'Лайтбоксы IP67 и объемные 3D-буквы',
        desc: 'Равномерное свечение без тёмных пятен, влагозащищённые светодиоды и блоки питания, лицевая или контражурная подсветка с подключением на фасаде.',
        caption: 'Архитектурные световые короба и объёмные вывески на фасаде',
        alt: 'Современный коммерческий фасад в сумерках со световыми лайтбоксами и объёмными вывесками',
      },
    },
    services: {
      num: '02 / КАТАЛОГ ПРОИЗВОДСТВА',
      title: 'Шесть направлений собственного цеха',
      note: 'Прямой расчёт цены по каждой позиции в WhatsApp',
      cta: 'Узнать цену в WhatsApp',
      waTemplate: (title) =>
        `Здравствуйте! Интересует направление «${title}». Подскажите, пожалуйста, ориентировочную стоимость и сроки.`,
      items: [
        {
          id: 'banners',
          num: '01',
          title: 'Баннеры',
          mode: 'Дневной фасад',
          shortDesc:
            'Широкоформатная и интерьерная печать высокого разрешения с проклейкой, люверсами и монтажом.',
          leadTime: '1–2 дня',
          priceFrom: 'от 2 500 ₸/м²',
          services: [
            'Широкоформатная печать на литом и ламинированном баннере',
            'Баннерная сетка для фасадов и строительных лесов',
            'Проклейка краёв, установка люверсов и карманов',
            'Высотный и фасадный монтаж в Алматы',
          ],
        },
        {
          id: 'lightboxes',
          num: '02',
          title: 'Лайтбоксы',
          mode: 'Ночная подсветка',
          shortDesc:
            'Световые короба любой формы с равномерной LED-подсветкой IP67 и влагозащитой.',
          leadTime: '2–5 дней',
          priceFrom: 'от 45 000 ₸/м²',
          services: [
            'Прямоугольные и фигурные фасадные лайтбоксы',
            'Двухсторонние панель-кронштейны',
            'Композитные короба с инкрустацией акрилом',
            'Влагозащищённая LED-подсветка IP67',
          ],
        },
        {
          id: 'signboards',
          num: '03',
          title: 'Вывески',
          mode: 'Фасад и интерьер',
          shortDesc:
            'Фасадные и интерьерные вывески из акрила, композита и нержавеющей стали.',
          leadTime: '2–5 дней',
          priceFrom: 'от 35 000 ₸',
          services: [
            'Фасадные вывески для магазинов, кафе и офисов',
            'Интерьерные логотипы и таблички на ресепшн',
            'Композитные фризы и входные группы',
            'Подготовка эскиза и подключение электрики',
          ],
        },
        {
          id: '3d-figures',
          num: '04',
          title: 'Объемные буквы',
          mode: 'Ночная подсветка',
          shortDesc:
            'Объемные световые и несветовые буквы, логотипы и крышные 3D-конструкции.',
          leadTime: '3–7 дней',
          priceFrom: 'от 8 000 ₸/буква',
          services: [
            'Световые объемные буквы с лицевой подсветкой',
            'Буквы с контражурной подсветкой',
            'Несветовые буквы из акрила, ПВХ и металла',
            'Объемные логотипы и крышные установки',
          ],
        },
        {
          id: 'metal-frames',
          num: '05',
          title: 'Металлокаркасы',
          mode: 'Несущая основа',
          shortDesc:
            'Сварка, антикоррозийная покраска и монтаж несущих рекламных конструкций.',
          leadTime: '2–4 дня',
          priceFrom: 'от 15 000 ₸/м²',
          services: [
            'Сварные рамы под баннеры и световые вывески',
            'Антикоррозийная грунтовка и покраска',
            'Уличные стелы, пилоны и рекламные щиты',
            'Демонтаж и усиление существующих конструкций',
          ],
        },
        {
          id: 'pos-materials',
          num: '06',
          title: 'POS-материалы',
          mode: 'Витрины и торговля',
          shortDesc:
            'Оклейка витрин, рекламные стойки, ролл-апы, пресс-стены и навигация.',
          leadTime: '1–3 дня',
          priceFrom: 'от 5 000 ₸/м²',
          services: [
            'Оклейка витрин и стёкол оракалом и перфоплёнкой',
            'Ролл-апы, X-баннеры и пресс-стены',
            'Информационные стенды и навигационные таблички',
            'Оформление торговых точек и фотозон',
          ],
        },
      ],
    },
    videos: {
      num: '03 / ВИДЕО РЕАЛЬНЫХ РАБОТ',
      title: 'Съемки из цеха и с монтажей в Алматы',
      tiktokBtn: 'Все ролики в TikTok @royal.banners →',
      waCta: 'Рассчитать похожий проект в WhatsApp →',
      waTemplate: (title) =>
        `Здравствуйте! Посмотрел(а) видео «${title}» на сайте banners.nrty.dev. Хочу рассчитать похожий проект.`,
      playAria: (title) => `Воспроизвести видео: ${title}`,
      filters: [
        { id: 'all', label: 'Все работы' },
        { id: 'banners', label: 'Пресс-стены и баннеры' },
        { id: '3d-figures', label: '3D-инсталляции и свет' },
        { id: 'lightboxes', label: 'Лайтбоксы' },
        { id: 'pos-materials', label: 'POS и брендирование' },
        { id: 'brand', label: 'О бренде' },
      ],
      items: [
        {
          id: 'work-1',
          num: '01',
          title: 'Пресс-стена для премьеры «Жоғалған жылу»',
          category: 'banners',
          categoryLabel: 'Пресс-стены и баннеры',
          src: '/videos/work_1.mp4',
          poster: '/videos/work_1.jpg?v=4',
        },
        {
          id: 'work-2',
          num: '02',
          title: 'Оформление кинопремьеры «Папасының қызы» (Kinoplexx)',
          category: 'banners',
          categoryLabel: 'Пресс-стены и баннеры',
          src: '/videos/work_2.mp4',
          poster: '/videos/work_2.jpg?v=4',
        },
        {
          id: 'work-3',
          num: '03',
          title: 'Световая 3D-фотозона и объёмные буквы «Папасының қызы»',
          category: '3d-figures',
          categoryLabel: '3D-инсталляции и свет',
          src: '/videos/work_3.mp4',
          poster: '/videos/work_3.jpg?v=4',
        },
        {
          id: 'work-4',
          num: '04',
          title: 'Интерьерные лайтбоксы и постеры для Kinoplexx',
          category: 'lightboxes',
          categoryLabel: 'Лайтбоксы',
          src: '/videos/work_4.mp4',
          poster: '/videos/work_4.jpg?v=4',
        },
        {
          id: 'work-6',
          num: '05',
          title: 'Брендирование летней зоны Corona и вывеска Déjàvu',
          category: 'pos-materials',
          categoryLabel: 'POS и брендирование',
          src: '/videos/work_6.mp4',
          poster: '/videos/work_6.jpg?v=4',
        },
        {
          id: 'work-5',
          num: '06',
          title: 'Фирменная заставка Royal Banners Almaty',
          category: 'brand',
          categoryLabel: 'О бренде',
          src: '/videos/work_5.mp4',
          poster: '/videos/work_5.jpg?v=4',
        },
      ],
    },
    quote: {
      num: '04 / БЫСТРЫЙ ЗАПРОС РАСЧЁТА',
      title: 'Соберите заявку и отправьте в WhatsApp',
      note: 'Без шаблонных прайсов — считаем точно под ваш фасад',
      categoryLabel: 'Что нужно изготовить',
      dimensionsLabel: 'Примерные размеры (если известны)',
      dimensionsPlaceholder: 'Например: 3 × 1.2 м или фасад магазина',
      designCheck: 'Нужна разработка макета / дизайна',
      installCheck: 'Нужен монтаж на объекте',
      commentLabel: 'Комментарий или адрес объекта',
      commentPlaceholder: 'Например: световые буквы с контражуром, 1-й этаж, район Абая',
      previewKicker: 'ГОТОВОЕ СООБЩЕНИЕ ДЛЯ WHATSAPP',
      submitWa: 'Отправить запрос в WhatsApp →',
      buildMessage: ({ category, dimensions, needDesign, needInstall, comment }) => {
        const lines = [
          'Здравствуйте! Хочу узнать стоимость в Royal Banners.',
          `Направление: ${category}`,
        ];
        if (dimensions.trim()) lines.push(`Примерные размеры: ${dimensions.trim()}`);
        lines.push(`Разработка макета: ${needDesign ? 'нужна' : 'макет уже есть'}`);
        lines.push(`Монтаж на объекте: ${needInstall ? 'нужен' : 'только изготовление'}`);
        if (comment.trim()) lines.push(`Комментарий: ${comment.trim()}`);
        return lines.join('\n');
      },
    },
    process: {
      num: '05 / ЭТАПЫ РАБОТЫ',
      title: 'От сообщения в WhatsApp до готовой вывески',
      steps: [
        {
          step: '01',
          title: 'Запрос в WhatsApp',
          desc: 'Присылаете размеры, фото фасада или задачу — консультируем и называем точную цену без скрытых доплат.',
        },
        {
          step: '02',
          title: 'Согласование и макет',
          desc: 'Уточняем размеры, подбираем материалы и утверждаем макет перед запуском в производство.',
        },
        {
          step: '03',
          title: 'Производство в цеху',
          desc: 'Изготавливаем вывеску, лайтбокс, баннер или металлокаркас на собственном оборудовании без посредников.',
        },
        {
          step: '04',
          title: 'Доставка и монтаж',
          desc: 'Доставляем готовую конструкцию на объект в Алматы, выполняем установку и подключение подсветки.',
        },
      ],
    },
    faq: {
      num: '06 / ЧАСТЫЕ ВОПРОСЫ',
      title: 'Условия заказа, сроки и монтаж',
      items: [
        {
          q: 'Как узнать точную стоимость вывески или баннера?',
          a: 'Стоимость зависит от размеров, выбранных материалов, типа подсветки и высоты монтажа. Напишите нам в WhatsApp на +7 708 932 18 54 или отправьте параметры через форму расчёта на сайте — мы быстро назовём точную сумму.',
        },
        {
          q: 'Сколько времени занимает изготовление?',
          a: 'Баннеры и стандартные POS-конструкции — от 1 до 3 рабочих дней. Лайтбоксы, фасадные вывески и объемные световые буквы — от 2 до 7 рабочих дней в зависимости от сложности.',
        },
        {
          q: 'Работаете ли вы с готовым макетом или делаете дизайн сами?',
          a: 'Работаем в обоих вариантах: можем принять ваш готовый макет в печать или подготовить дизайн вывески, пресс-стены и фотозоны под нужные размеры.',
        },
        {
          q: 'Выполняете ли вы доставку и монтаж по Алматы?',
          a: 'Да, привозим готовые конструкции на объект, монтируем баннеры, пресс-стены, вывески и подключаем световые элементы на месте.',
        },
      ],
    },
    footer: {
      tagline: 'Наружная реклама в Алматы',
      waMsg: 'Здравствуйте! Хочу проконсультироваться по наружной рекламе.',
    },
  },

  kk: {
    meta: {
      title: 'Royal Banners — Алматыдағы сыртқы жарнама және маңдайшалар',
    },
    brand: {
      city: 'АЛМАТЫ · ЦЕХ',
      railNote: 'Алматы · Жеке цех · Бағасы WhatsApp-та',
      railWaBtn: 'WhatsApp-та есептеу',
      railWaMsg: 'Сәлеметсіз бе! Сыртқы жарнама жасау бағасын білгім келеді.',
      mobileWaMsg: 'Сәлеметсіз бе! Маңдайша немесе баннер бағасын білгім келеді.',
      navAria: 'Royal Banners сайт навигациясы',
      mobileNavAria: 'Бөлімдер',
      heroAria: 'Негізгі шарттар',
      contrastAria: 'Күндізгі және түнгі конструкциялар',
      filterAria: 'Видеоларды санат бойынша сүзу',
      langAria: 'Тілді таңдау',
    },
    nav: [
      { id: 'overview', num: '01', label: 'Өндіріс' },
      { id: 'services', num: '02', label: 'Қызметтер' },
      { id: 'videos', num: '03', label: 'Жұмыс видеолары' },
      { id: 'quote', num: '04', label: 'Бағаны есептеу' },
      { id: 'process', num: '05', label: 'Тапсырыс кезеңдері' },
      { id: 'faq', num: '06', label: 'Сұрақтар' },
    ],
    hero: {
      eyebrow: 'ТОЛЫҚ ЦИКЛДЫ СЫРТҚЫ ЖАРНАМА · АЛМАТЫ',
      title: 'Бизнесіңізге күндіз де, түнде де көрінетін маңдайшалар',
      lead: 'Баннерлер, IP67 жарық лайтбокстары, қасбет маңдайшалары, көлемді 3D-әріптер мен дәнекерленген металл қаңқаларды делдалсыз өз цехымызда жасаймыз. Нақты бағасын өлшемдер мен қасбет фотосы бойынша тікелей WhatsApp-та есептейміз.',
      ctaWa: 'WhatsApp-та бағасын білу',
      ctaWaMsg: 'Сәлеметсіз бе! Алматыда сыртқы жарнама бағасын есептеу керек еді.',
      ctaVideos: 'Жұмыс видеоларын көру (6)',
      pauseVideo: 'Фонды тоқтату',
      playVideo: 'Фонды қосу',
      kpis: [
        { label: 'ДАЙЫНДАУ МЕРЗІМІ', value: '1–5 КҮН' },
        { label: 'ӨНДІРІС', value: 'ЖЕКЕ ЦЕХ' },
        { label: 'ОРНАТУ', value: 'АЛМАТЫДА КІЛТКЕ ДЕЙІН' },
        { label: 'БАҒА ЕСЕПТЕУ', value: 'ТЕК WHATSAPP-ТА' },
      ],
    },
    trust: {
      clientsLabel: 'АЛМАТЫДА БІЗГЕ СЕНЕДІ',
      clients: ['Kinoplexx', 'Corona', 'Déjàvu'],
      casesLink: 'Нақты кейстерді көру →',
      payLabel: 'ЫҢҒАЙЛЫ ТӨЛЕМ',
      payments: ['Kaspi Pay / QR', 'ЖШС үшін қолма-қолсыз (ЭШФ, АВР)', 'Шарт бойынша жұмыс'],
    },
    contrast: {
      day: {
        kicker: 'КҮНДІЗГІ ҚАСБЕТ · ЖЕКЕ ЦЕХ',
        title: 'Баннерлер, композит фриздер, витриналар және қаңқалар',
        desc: 'Құйылған баннер мен торға айқын кең форматты басып шығару, әйнек витриналарды ұқыпты жапсыру және Алматы климатына төзімді коррозияға қарсы өңделген металл қаңқалар.',
        caption: 'УФ-басып шығару, ЧПУ фрезерлеу және цехта құрастыру',
        alt: 'Кең форматты принтері мен ЧПУ станогы бар Royal Banners өндіріс цехы',
      },
      night: {
        kicker: 'ТҮНГІ ЖАРЫҚТАНДЫРУ · LED IP67',
        title: 'IP67 лайтбокстар және көлемді 3D-әріптер',
        desc: 'Қара дақсыз біркелкі жарық, ылғалдан қорғалған жарықдиодтар мен қуат блоктары, қасбетте электр желісіне қосумен алдыңғы немесе контражурлы жарықтандыру.',
        caption: 'Қасбеттегі сәулеттік жарық қораптары мен көлемді маңдайшалар',
        alt: 'Ымырттағы заманауи коммерциялық ғимараттың жарық лайтбокстары мен маңдайшалары',
      },
    },
    services: {
      num: '02 / ӨНДІРІС КАТАЛОГЫ',
      title: 'Жеке цехтың алты негізгі бағыты',
      note: 'Әр бағыт бойынша бағаны тікелей WhatsApp-та есептейміз',
      cta: 'WhatsApp-та бағасын білу',
      waTemplate: (title) =>
        `Сәлеметсіз бе! «${title}» бағыты қызықтырады. Шамамен бағасы мен мерзімін айтып жібересіз бе?`,
      items: [
        {
          id: 'banners',
          num: '01',
          title: 'Баннерлер',
          mode: 'Күндізгі қасбет',
          shortDesc:
            'Жиектерін желімдеу, люверстер орнату және монтажбен жоғары ажыратымдылықтағы кең форматты басып шығару.',
          leadTime: '1–2 күн',
          priceFrom: '2 500 ₸/м² бастап',
          services: [
            'Құйылған және ламинатталған баннерге кең форматты басып шығару',
            'Қасбеттер мен құрылыс алаңдарына арналған баннер торы',
            'Жиектерді желімдеу, люверстер мен қалталар орнату',
            'Алматыда биіктік және қасбеттік монтаж',
          ],
        },
        {
          id: 'lightboxes',
          num: '02',
          title: 'Лайтбокстар',
          mode: 'Түнгі жарық',
          shortDesc:
            'Біркелкі LED IP67 жарықтандыруы және ылғалдан қорғанысы бар кез келген пішіндегі жарық қораптары.',
          leadTime: '2–5 күн',
          priceFrom: '45 000 ₸/м² бастап',
          services: [
            'Тікбұрышты және фигуралы қасбет лайтбокстары',
            'Екі жақты панель-кронштейндер',
            'Акрил инкрустациясы бар композит қораптар',
            'Ылғалдан қорғалған IP67 LED жарықтандыру',
          ],
        },
        {
          id: 'signboards',
          num: '03',
          title: 'Маңдайшалар',
          mode: 'Қасбет және интерьер',
          shortDesc:
            'Акрил, композит және тот баспайтын болаттан жасалған қасбеттік және интерьерлік маңдайшалар.',
          leadTime: '2–5 күн',
          priceFrom: '35 000 ₸ бастап',
          services: [
            'Дүкен, дәмхана және кеңселерге арналған қасбет маңдайшалары',
            'Ресепшнге арналған интерьер логотиптері мен тақтайшалар',
            'Композитті фриздер және кіреберіс топтары',
            'Эскиз дайындау және электр желісіне қосу',
          ],
        },
        {
          id: '3d-figures',
          num: '04',
          title: 'Көлемді әріптер',
          mode: 'Түнгі жарық',
          shortDesc:
            'Жарықты және жарықсыз көлемді әріптер, логотиптер және шатыр 3D-конструкциялары.',
          leadTime: '3–7 күн',
          priceFrom: '8 000 ₸/әріптен',
          services: [
            'Алдыңғы жарығы бар көлемді әріптер',
            'Контражурлы жарығы бар әріптер',
            'Акрил, ПВХ және металдан жасалған жарықсыз әріптер',
            'Көлемді логотиптер және шатыр конструкциялары',
          ],
        },
        {
          id: 'metal-frames',
          num: '05',
          title: 'Металл қаңқалар',
          mode: 'Тірек негіз',
          shortDesc:
            'Тірек жарнама конструкцияларын дәнекерлеу, коррозияға қарсы бояу және орнату.',
          leadTime: '2–4 күн',
          priceFrom: '15 000 ₸/м² бастап',
          services: [
            'Баннерлер мен жарық маңдайшаларға арналған дәнекерленген рамалар',
            'Коррозияға қарсы грунтовка және бояу',
            'Көше стелалары, пилондар және жарнама қалқандары',
            'Ескі конструкцияларды бөлшектеу және нығайту',
          ],
        },
        {
          id: 'pos-materials',
          num: '06',
          title: 'POS-материалдар',
          mode: 'Витрина және сауда',
          shortDesc:
            'Витриналарды жапсыру, жарнама тіректері, ролл-аптар, пресс-қабырғалар және навигация.',
          leadTime: '1–3 күн',
          priceFrom: '5 000 ₸/м² бастап',
          services: [
            'Витриналар мен әйнектерді оракал және перфоплёнкамен жапсыру',
            'Ролл-аптар, X-баннерлер және пресс-қабырғалар',
            'Ақпараттық стендтер мен навигация тақтайшалары',
            'Сауда нүктелері мен фотоаймақтарды безендіру',
          ],
        },
      ],
    },
    videos: {
      num: '03 / НАҚТЫ ЖҰМЫС ВИДЕОЛАРЫ',
      title: 'Алматыдағы цех пен монтаж түсірілімдері',
      tiktokBtn: 'Барлық роликтер TikTok @royal.banners →',
      waCta: 'Ұқсас жобаны WhatsApp-та есептеу →',
      waTemplate: (title) =>
        `Сәлеметсіз бе! banners.nrty.dev сайтынан «${title}» видеосын көрдім. Ұқсас жобаны есептегім келеді.`,
      playAria: (title) => `Видеоны ойнату: ${title}`,
      filters: [
        { id: 'all', label: 'Барлық жұмыстар' },
        { id: 'banners', label: 'Пресс-қабырға және баннерлер' },
        { id: '3d-figures', label: '3D-инсталляция және жарық' },
        { id: 'lightboxes', label: 'Лайтбокстар' },
        { id: 'pos-materials', label: 'POS және брендтеу' },
        { id: 'brand', label: 'Бренд туралы' },
      ],
      items: [
        {
          id: 'work-1',
          num: '01',
          title: '«Жоғалған жылу» премьерасына арналған пресс-қабырға',
          category: 'banners',
          categoryLabel: 'Пресс-қабырға және баннерлер',
          src: '/videos/work_1.mp4',
          poster: '/videos/work_1.jpg?v=4',
        },
        {
          id: 'work-2',
          num: '02',
          title: '«Папасының қызы» кинопремьерасын безендіру (Kinoplexx)',
          category: 'banners',
          categoryLabel: 'Пресс-қабырға және баннерлер',
          src: '/videos/work_2.mp4',
          poster: '/videos/work_2.jpg?v=4',
        },
        {
          id: 'work-3',
          num: '03',
          title: '«Папасының қызы» жарықты 3D-фотоаймағы және көлемді әріптері',
          category: '3d-figures',
          categoryLabel: '3D-инсталляция және жарық',
          src: '/videos/work_3.mp4',
          poster: '/videos/work_3.jpg?v=4',
        },
        {
          id: 'work-4',
          num: '04',
          title: 'Kinoplexx үшін интерьерлік лайтбокстар мен постерлер',
          category: 'lightboxes',
          categoryLabel: 'Лайтбокстар',
          src: '/videos/work_4.mp4',
          poster: '/videos/work_4.jpg?v=4',
        },
        {
          id: 'work-6',
          num: '05',
          title: 'Corona жазғы аймағын брендтеу және Déjàvu маңдайшасы',
          category: 'pos-materials',
          categoryLabel: 'POS және брендтеу',
          src: '/videos/work_6.mp4',
          poster: '/videos/work_6.jpg?v=4',
        },
        {
          id: 'work-5',
          num: '06',
          title: 'Royal Banners Almaty фирмалық заставкасы',
          category: 'brand',
          categoryLabel: 'Бренд туралы',
          src: '/videos/work_5.mp4',
          poster: '/videos/work_5.jpg?v=4',
        },
      ],
    },
    quote: {
      num: '04 / ЖЫЛДАМ БАҒА СҰРАНЫСЫ',
      title: 'Өтінімді жинап, WhatsApp-қа жіберіңіз',
      note: 'Шаблонды прайссыз — дәл сіздің қасбетіңізге есептейміз',
      categoryLabel: 'Не жасау қажет',
      dimensionsLabel: 'Шамамен өлшемдері (белгілі болса)',
      dimensionsPlaceholder: 'Мысалы: 3 × 1.2 м немесе дүкен қасбеті',
      designCheck: 'Макет / дизайн әзірлеу қажет',
      installCheck: 'Нысанда орнату (монтаж) қажет',
      commentLabel: 'Түсініктеме немесе нысан мекенжайы',
      commentPlaceholder: 'Мысалы: контражурлы жарық әріптер, 1-қабат, Абай ауданы',
      previewKicker: 'WHATSAPP ҮШІН ДАЙЫН ХАБАРЛАМА',
      submitWa: 'Сұранысты WhatsApp-қа жіберу →',
      buildMessage: ({ category, dimensions, needDesign, needInstall, comment }) => {
        const lines = [
          'Сәлеметсіз бе! Royal Banners-тен бағасын білгім келеді.',
          `Бағыт: ${category}`,
        ];
        if (dimensions.trim()) lines.push(`Шамамен өлшемдер: ${dimensions.trim()}`);
        lines.push(`Макет әзірлеу: ${needDesign ? 'қажет' : 'дайын макет бар'}`);
        lines.push(`Нысанда монтаж: ${needInstall ? 'қажет' : 'тек дайындау'}`);
        if (comment.trim()) lines.push(`Түсініктеме: ${comment.trim()}`);
        return lines.join('\n');
      },
    },
    process: {
      num: '05 / ЖҰМЫС КЕЗЕҢДЕРІ',
      title: 'WhatsApp хабарламасынан дайын маңдайшаға дейін',
      steps: [
        {
          step: '01',
          title: 'WhatsApp-қа сұраныс',
          desc: 'Өлшемдерді, қасбет фотосын немесе тапсырманы жібересіз — кеңес беріп, жасырын үстемесіз нақты бағаны айтамыз.',
        },
        {
          step: '02',
          title: 'Келісу және макет',
          desc: 'Өлшемдерді нақтылап, материалдарды таңдаймыз және өндіріске жібермес бұрын макетті бекітеміз.',
        },
        {
          step: '03',
          title: 'Цехтағы өндіріс',
          desc: 'Маңдайшаны, лайтбоксты, баннерді немесе металл қаңқаны делдалсыз өз жабдықтарымызда жасаймыз.',
        },
        {
          step: '04',
          title: 'Жеткізу және монтаж',
          desc: 'Дайын конструкцияны Алматыдағы нысанға жеткізіп, орнатамыз және жарықтандыруды қосамыз.',
        },
      ],
    },
    faq: {
      num: '06 / ЖИІ ҚОЙЫЛАТЫН СҰРАҚТАР',
      title: 'Тапсырыс шарттары, мерзімі және монтаж',
      items: [
        {
          q: 'Маңдайша немесе баннердің нақты бағасын қалай білуге болады?',
          a: 'Баға өлшемге, таңдалған материалдарға, жарықтандыру түріне және монтаж биіктігіне байланысты. +7 708 932 18 54 WhatsApp нөміріне жазыңыз немесе сайттағы есептеу формасы арқылы параметрлерді жіберіңіз — нақты соманы жылдам айтамыз.',
        },
        {
          q: 'Дайындау қанша уақыт алады?',
          a: 'Баннерлер мен стандартты POS-конструкциялар — 1-ден 3 жұмыс күніне дейін. Лайтбокстар, қасбет маңдайшалары және көлемді жарық әріптер — күрделілігіне қарай 2-ден 7 жұмыс күніне дейін.',
        },
        {
          q: 'Дайын макетпен жұмыс істейсіздер ме, әлде дизайнды өздеріңіз жасайсыздар ма?',
          a: 'Екі нұсқада да жұмыс істейміз: сіздің дайын макетіңізді баспаға қабылдай аламыз немесе қажетті өлшемдерге сай маңдайша, пресс-қабырға және фотоаймақ дизайнын әзірлейміз.',
        },
        {
          q: 'Алматы бойынша жеткізу және монтаж жасайсыздар ма?',
          a: 'Иә, дайын конструкцияларды нысанға жеткіземіз, баннерлерді, пресс-қабырғаларды, маңдайшаларды орнатамыз және жарық элементтерін қосамыз.',
        },
      ],
    },
    footer: {
      tagline: 'Алматыдағы сыртқы жарнама',
      waMsg: 'Сәлеметсіз бе! Сыртқы жарнама бойынша кеңес алғым келеді.',
    },
  },

  en: {
    meta: {
      title: 'Royal Banners — Outdoor Signage & Fabrication in Almaty',
    },
    brand: {
      city: 'ALMATY · WORKSHOP',
      railNote: 'Almaty · In-house workshop · Pricing via WhatsApp',
      railWaBtn: 'Get Quote on WhatsApp',
      railWaMsg: 'Hello! I would like to get a quote for outdoor signage in Almaty.',
      mobileWaMsg: 'Hello! I would like to know the price for a signboard or banner.',
      navAria: 'Royal Banners site navigation',
      mobileNavAria: 'Sections',
      heroAria: 'Key production terms',
      contrastAria: 'Daylight and night signage',
      filterAria: 'Filter work videos by category',
      langAria: 'Language selector',
    },
    nav: [
      { id: 'overview', num: '01', label: 'Production' },
      { id: 'services', num: '02', label: 'Catalog' },
      { id: 'videos', num: '03', label: 'Work Videos' },
      { id: 'quote', num: '04', label: 'Get Quote' },
      { id: 'process', num: '05', label: 'Workflow' },
      { id: 'faq', num: '06', label: 'FAQ' },
    ],
    hero: {
      eyebrow: 'FULL-CYCLE OUTDOOR ADVERTISING · ALMATY',
      title: 'High-visibility signage for businesses day and night',
      lead: 'We fabricate banners, IP67 illuminated lightboxes, facade signboards, 3D channel letters, and welded steel frames in our own Almaty workshop without middlemen. Exact quotes are calculated directly in WhatsApp based on dimensions and facade photos.',
      ctaWa: 'Get Price on WhatsApp',
      ctaWaMsg: 'Hello! I need a quote for outdoor signage in Almaty.',
      ctaVideos: 'Watch Work Videos (6)',
      pauseVideo: 'Pause background',
      playVideo: 'Play background',
      kpis: [
        { label: 'LEAD TIME', value: '1–5 DAYS' },
        { label: 'FABRICATION', value: 'IN-HOUSE WORKSHOP' },
        { label: 'INSTALLATION', value: 'TURNKEY IN ALMATY' },
        { label: 'PRICING', value: 'WHATSAPP ONLY' },
      ],
    },
    trust: {
      clientsLabel: 'TRUSTED IN ALMATY BY',
      clients: ['Kinoplexx', 'Corona', 'Déjàvu'],
      casesLink: 'Watch real projects →',
      payLabel: 'PAYMENT OPTIONS',
      payments: ['Kaspi Pay / QR', 'B2B Bank Transfer (ESF, AVR)', 'Official Contract'],
    },
    contrast: {
      day: {
        kicker: 'DAYLIGHT FACADE · IN-HOUSE WORKSHOP',
        title: 'Banners, composite friezes, storefronts & steel frames',
        desc: 'Sharp wide-format printing on cast vinyl and mesh, clean storefront glass branding, and anti-corrosion welded steel frames engineered for Almaty weather.',
        caption: 'UV printing, CNC milling, and in-house assembly',
        alt: 'Royal Banners signage fabrication workshop with flatbed printer and CNC router',
      },
      night: {
        kicker: 'NIGHT ILLUMINATION · LED IP67',
        title: 'IP67 lightboxes & 3D channel letters',
        desc: 'Even illumination with zero dark spots, weatherproof LED modules and power supplies, front-lit or halo-lit channel letters wired directly on your facade.',
        caption: 'Architectural illuminated lightboxes and facade signage at night',
        alt: 'Modern commercial building facade at twilight with glowing architectural lightboxes',
      },
    },
    services: {
      num: '02 / PRODUCTION CATALOG',
      title: 'Six in-house workshop disciplines',
      note: 'Direct custom quote for every item via WhatsApp',
      cta: 'Get Price on WhatsApp',
      waTemplate: (title) =>
        `Hello! I am interested in "${title}". Could you share an estimated price and lead time?`,
      items: [
        {
          id: 'banners',
          num: '01',
          title: 'Banners',
          mode: 'Daylight facade',
          shortDesc:
            'High-resolution wide-format and interior printing with hem welding, eyelets, and installation.',
          leadTime: '1–2 days',
          priceFrom: 'from 2,500 ₸/m²',
          services: [
            'Wide-format printing on cast and laminated vinyl',
            'Banner mesh for facades and scaffolding',
            'Edge welding, metal eyelets, and pole pockets',
            'High-altitude and facade mounting in Almaty',
          ],
        },
        {
          id: 'lightboxes',
          num: '02',
          title: 'Lightboxes',
          mode: 'Night illumination',
          shortDesc:
            'Custom-shaped illuminated cabinets with even IP67 LED lighting and weather sealing.',
          leadTime: '2–5 days',
          priceFrom: 'from 45,000 ₸/m²',
          services: [
            'Rectangular and custom-shaped facade lightboxes',
            'Double-sided projecting blade signs',
            'Composite cabinets with acrylic inlay',
            'Waterproof IP67 LED modules & drivers',
          ],
        },
        {
          id: 'signboards',
          num: '03',
          title: 'Signboards',
          mode: 'Facade & interior',
          shortDesc:
            'Facade and interior signage crafted from acrylic, aluminum composite, and stainless steel.',
          leadTime: '2–5 days',
          priceFrom: 'from 35,000 ₸',
          services: [
            'Storefront signboards for retail, cafes, and offices',
            'Interior reception logos and wayfinding plaques',
            'Composite fascia friezes and entrance groups',
            'Visual mockup preparation and electrical hookup',
          ],
        },
        {
          id: '3d-figures',
          num: '04',
          title: '3D Channel Letters',
          mode: 'Night illumination',
          shortDesc:
            'Illuminated and non-illuminated 3D letters, brand logos, and rooftop structures.',
          leadTime: '3–7 days',
          priceFrom: 'from 8,000 ₸/letter',
          services: [
            'Front-lit acrylic 3D channel letters',
            'Halo-lit (backlit) architectural letters',
            'Non-lit acrylic, PVC, and metal letters',
            '3D brand logos and rooftop installations',
          ],
        },
        {
          id: 'metal-frames',
          num: '05',
          title: 'Steel Frames',
          mode: 'Structural base',
          shortDesc:
            'Welding, anti-corrosion priming, and installation of load-bearing signage structures.',
          leadTime: '2–4 days',
          priceFrom: 'from 15,000 ₸/m²',
          services: [
            'Welded frames for banners and illuminated signs',
            'Anti-corrosion primer and protective paint',
            'Outdoor pylons, totems, and billboards',
            'Dismantling and reinforcement of existing frames',
          ],
        },
        {
          id: 'pos-materials',
          num: '06',
          title: 'POS Materials',
          mode: 'Retail & events',
          shortDesc:
            'Window vinyl graphics, display stands, roll-ups, press walls, and retail wayfinding.',
          leadTime: '1–3 days',
          priceFrom: 'from 5,000 ₸/m²',
          services: [
            'Storefront glass wrapping with Oracal & perforated vinyl',
            'Roll-ups, X-banners, and event press walls',
            'Info boards and directional signage',
            'Retail point-of-sale branding and photo zones',
          ],
        },
      ],
    },
    videos: {
      num: '03 / REAL PROJECT VIDEOS',
      title: 'Footage from our workshop and Almaty installations',
      tiktokBtn: 'All videos on TikTok @royal.banners →',
      waCta: 'Quote a similar project on WhatsApp →',
      waTemplate: (title) =>
        `Hello! I watched the video "${title}" on banners.nrty.dev and would like a quote for a similar project.`,
      playAria: (title) => `Play video: ${title}`,
      filters: [
        { id: 'all', label: 'All works' },
        { id: 'banners', label: 'Press walls & banners' },
        { id: '3d-figures', label: '3D installations & light' },
        { id: 'lightboxes', label: 'Lightboxes' },
        { id: 'pos-materials', label: 'POS & branding' },
        { id: 'brand', label: 'Brand' },
      ],
      items: [
        {
          id: 'work-1',
          num: '01',
          title: 'Press wall for the "Jogalgan Jylu" film premiere',
          category: 'banners',
          categoryLabel: 'Press walls & banners',
          src: '/videos/work_1.mp4',
          poster: '/videos/work_1.jpg?v=4',
        },
        {
          id: 'work-2',
          num: '02',
          title: 'Cinema premiere branding for "Papasynyn Kyzy" (Kinoplexx)',
          category: 'banners',
          categoryLabel: 'Press walls & banners',
          src: '/videos/work_2.mp4',
          poster: '/videos/work_2.jpg?v=4',
        },
        {
          id: 'work-3',
          num: '03',
          title: 'Illuminated 3D photo zone & letters for "Papasynyn Kyzy"',
          category: '3d-figures',
          categoryLabel: '3D installations & light',
          src: '/videos/work_3.mp4',
          poster: '/videos/work_3.jpg?v=4',
        },
        {
          id: 'work-4',
          num: '04',
          title: 'Interior lightboxes and movie posters for Kinoplexx',
          category: 'lightboxes',
          categoryLabel: 'Lightboxes',
          src: '/videos/work_4.mp4',
          poster: '/videos/work_4.jpg?v=4',
        },
        {
          id: 'work-6',
          num: '05',
          title: 'Corona summer terrace branding & Déjàvu signboard',
          category: 'pos-materials',
          categoryLabel: 'POS & branding',
          src: '/videos/work_6.mp4',
          poster: '/videos/work_6.jpg?v=4',
        },
        {
          id: 'work-5',
          num: '06',
          title: 'Royal Banners Almaty brand showcase intro',
          category: 'brand',
          categoryLabel: 'Brand',
          src: '/videos/work_5.mp4',
          poster: '/videos/work_5.jpg?v=4',
        },
      ],
    },
    quote: {
      num: '04 / FAST QUOTE BUILDER',
      title: 'Build your brief and send it via WhatsApp',
      note: 'No generic price sheets — calculated accurately for your facade',
      categoryLabel: 'What needs to be fabricated',
      dimensionsLabel: 'Approximate dimensions (if known)',
      dimensionsPlaceholder: 'e.g. 3 × 1.2 m or storefront facade',
      designCheck: 'Need layout / design preparation',
      installCheck: 'Need on-site installation',
      commentLabel: 'Comment or site location',
      commentPlaceholder: 'e.g. halo-lit 3D letters, ground floor, Abay Ave area',
      previewKicker: 'READY WHATSAPP MESSAGE',
      submitWa: 'Send Quote Request via WhatsApp →',
      buildMessage: ({ category, dimensions, needDesign, needInstall, comment }) => {
        const lines = [
          'Hello! I would like a quote from Royal Banners.',
          `Category: ${category}`,
        ];
        if (dimensions.trim()) lines.push(`Approx. dimensions: ${dimensions.trim()}`);
        lines.push(`Design layout: ${needDesign ? 'needed' : 'already have artwork'}`);
        lines.push(`On-site installation: ${needInstall ? 'needed' : 'fabrication only'}`);
        if (comment.trim()) lines.push(`Notes: ${comment.trim()}`);
        return lines.join('\n');
      },
    },
    process: {
      num: '05 / HOW WE WORK',
      title: 'From a WhatsApp message to an installed signboard',
      steps: [
        {
          step: '01',
          title: 'WhatsApp Brief',
          desc: 'Send dimensions, facade photos, or your task — we consult and provide a transparent price with no hidden fees.',
        },
        {
          step: '02',
          title: 'Approval & Mockup',
          desc: 'We verify sizes, match materials, and finalize the layout mockup before starting fabrication.',
        },
        {
          step: '03',
          title: 'In-House Fabrication',
          desc: 'We build your signboard, lightbox, banner, or steel frame on our own equipment without intermediaries.',
        },
        {
          step: '04',
          title: 'Delivery & Mounting',
          desc: 'We deliver the finished structure anywhere in Almaty, mount it securely, and wire the lighting.',
        },
      ],
    },
    faq: {
      num: '06 / FREQUENT QUESTIONS',
      title: 'Ordering terms, lead times & installation',
      items: [
        {
          q: 'How do I get an exact price for a signboard or banner?',
          a: 'Pricing depends on dimensions, materials, lighting type, and mounting height. Message us on WhatsApp at +7 708 932 18 54 or use the quote builder above — we will reply quickly with an exact figure.',
        },
        {
          q: 'How long does fabrication take?',
          a: 'Banners and standard POS structures take 1–3 business days. Lightboxes, facade signboards, and illuminated 3D channel letters take 2–7 business days depending on complexity.',
        },
        {
          q: 'Do you accept print-ready artwork or create the design?',
          a: 'Both: we can print directly from your ready files or prepare a custom signboard, press wall, or photo-zone layout to your exact dimensions.',
        },
        {
          q: 'Do you handle delivery and installation in Almaty?',
          a: 'Yes, we deliver finished structures to your site, install banners, press walls, and signboards, and connect all lighting on location.',
        },
      ],
    },
    footer: {
      tagline: 'Outdoor Signage in Almaty',
      waMsg: 'Hello! I would like a consultation on outdoor signage.',
    },
  },
};
