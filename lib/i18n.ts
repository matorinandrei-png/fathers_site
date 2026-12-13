export type Locale = 'ru' | 'en';

export const defaultLocale: Locale = 'ru';
export const locales: Locale[] = ['ru', 'en'];

const ru = {
  meta: {
    titleDefault: 'Андрей Маторин — живопись',
    titleTemplate: '%s — Андрей Маторин',
    description: 'Живопись как способ услышать себя. Работы, мысли и мастерская художника Андрея Маторина.',
    appleTitle: 'Маторин',
  },
  a11y: {
    skip: 'Перейти к содержанию',
    mainNav: 'Основная навигация',
    footerNav: 'Навигация в подвале',
    appRegion: 'Приложение сайта',
    langSwitch: 'Язык сайта',
    langRu: 'Русская версия',
    langEn: 'Английская версия',
  },
  nav: {
    works: 'Работы',
    thoughts: 'Мысли',
    studio: 'Мастерская',
    contact: 'Контакт',
    menu: 'Меню',
    close: 'Закрыть',
  },
  footer: { name: 'Андрей Маторин', tagline: 'Живопись. Мысли. Присутствие.' },
  home: {
    eyebrow: 'Живопись Андрея Маторина',
    nameLines: ['Андрей', 'Маторин'],
    quote: '«Я пишу свои картины только для того, чтобы понять, о чем я думаю».',
    ctaWorks: 'Смотреть работы',
    heroAlt: 'Картина «Пробуждение» на мольберте',
    heroTitle: 'Пробуждение, 2026',
    heroMaterials: 'Акрил, смешанная техника · 50 × 50 см',
    manifesto: 'Живопись как способ услышать себя.',
    featuredTitle: 'Избранные работы',
    allWorks: 'Все работы',
    seriesTitle: 'Две серии',
    seriesSubtitle: 'Разные формы одного разговора',
    series: { energy: 'Энергия', flowers: 'Цветы' },
    seriesNotes: { energy: 'Движение и внутренние состояния', flowers: 'Природная форма и переживание' },
    seriesAlt: { energy: 'Перекресток — серия Энергия', flowers: 'Ночные фонарики — серия Цветы' },
    thoughtsEyebrow: 'Из мыслей автора',
    thoughtsQuote: '«Пустота — это часть искусства, это возможность для зрителей думать, что там и для чего».',
    readThoughts: 'Читать мысли',
    studioTitle: 'Мастерская',
    studioAlt: 'Андрей Маторин с картинами в своей мастерской',
    studioEyebrow: 'Рядом с художником',
    studioLines: ['Картины, мысли', 'и пространство,', 'в котором они', 'появляются.'],
    studioLink: 'Заглянуть в мастерскую',
  },
  works: {
    metaTitle: 'Работы',
    eyebrow: 'Живопись',
    title: 'Работы',
    intro: ['Две серии. Разные состояния.', 'У каждого полотна — свой ритм.'],
    loading: 'Загружаем работы…',
    note: 'Стоимость и возможность приобретения уточняются индивидуально.',
    filterLabel: 'Выбрать серию',
    all: 'Все работы',
  },
  work: {
    back: 'Все работы',
    year: 'Год',
    size: 'Размер',
    medium: 'Материалы',
    price: 'Стоимость по запросу',
    ask: 'Узнать стоимость',
    secondary: 'Возможность приобретения уточняется у художника.',
    sameSeries: 'В той же серии',
    notFound: 'Работа не найдена',
  },
  thoughts: {
    metaTitle: 'Мысли',
    metaDescription: 'Мысли Андрея Маторина о живописи, времени, внутреннем состоянии и неповторимости каждой работы.',
    eyebrow: 'Записи Андрея Маторина',
    title: 'Мысли на бумаге',
    intro: ['О внутреннем состоянии, тишине', 'и неповторимости каждого полотна.'],
    statementTitle: 'О том, зачем я пишу',
    fullText: 'Полный текст об авторе',
    earlierTitle: 'Еще несколько мыслей',
    back: 'Вернуться к картинам',
  },
  studio: {
    metaTitle: 'Об авторе и мастерская',
    metaDescription: 'Андрей Маторин — об абстрактной живописи, смешанной технике и творчестве как способе понять себя.',
    eyebrow: 'Андрей Маторин',
    title: 'Мастерская',
    intro: ['Место, где мысль', 'становится живописью.'],
    aboutLink: 'Об авторе',
    coverAlt: 'Андрей Маторин в мастерской',
    statementEyebrow: 'От первого лица',
    statementTitle: 'Об авторе',
    lead: '«Я пишу потому, что я есть и я здесь».',
    thoughtsLink: 'Мысли на бумаге',
    captionAwakening: '«Пробуждение» в мастерской',
    captionDepth: '«Глубина» в мастерской',
    endLines: ['Продолжим разговор', 'через картины.'],
    endLink: 'Смотреть работы',
  },
  inquiry: {
    eyebrow: 'Личный разговор',
    title: 'Поговорим о картине',
    titleArtwork: 'Узнать стоимость',
    intro: 'Если какая-то работа отозвалась вам, узнайте ее стоимость и обсудите приобретение с художником.',
    introArtwork: 'Стоимость и возможность приобретения можно уточнить у художника.',
    artwork: 'Картина',
    optional: '(необязательно)',
    none: 'Не выбрана',
    hidden: 'Оставьте поле пустым',
    name: 'Ваше имя',
    contact: 'Email или телефон',
    message: 'Сообщение',
    consent: 'Согласен на передачу имени, контакта и сообщения художнику через сервис FormSubmit для ответа на мой запрос.',
    send: 'Отправить запрос',
    sending: 'Отправляем…',
    price: 'Стоимость по запросу',
    offline: 'Нет соединения. Подключитесь к интернету и попробуйте снова — запрос еще не отправлен.',
    missing: 'Укажите имя и email или телефон для ответа.',
    success: 'Спасибо! Ваш запрос отправлен.',
    activation: 'Прием сообщений с сайта еще активируется, поэтому письмо пока не дойдет. Текст сохранен в форме — отправьте его напрямую:',
    error: 'Сервис не подтвердил отправку. Текст сохранен в форме. Попробуйте снова или отправьте его напрямую:',
    timeout: 'Сервис не ответил. Текст сохранен в форме. Попробуйте снова или отправьте его напрямую:',
    fallback: 'Отправить это сообщение на',
    mail: { name: 'Имя', contact: 'Контакт', painting: 'Картина', message: 'Сообщение' },
  },
  gallery: { viewCloser: 'Рассмотреть ближе', close: 'Закрыть', photo: 'Фотография', extra: ' — дополнительная фотография' },
  pwa: { region: 'Приложение сайта', install: 'Установить сайт', update: 'Доступна новая версия. Обновить' },
  notFound: { eyebrow: 'Страница не найдена', title: 'Здесь пока пусто.', text: 'Возможно, работа находится в другом разделе.', link: 'Посмотреть картины' },
};

const en: typeof ru = {
  meta: {
    titleDefault: 'Andrey Matorin — Painting',
    titleTemplate: '%s — Andrey Matorin',
    description: 'Painting as a way to hear yourself. Works, thoughts and the studio of artist Andrey Matorin.',
    appleTitle: 'Matorin',
  },
  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    footerNav: 'Footer navigation',
    appRegion: 'Site app',
    langSwitch: 'Site language',
    langRu: 'Russian version',
    langEn: 'English version',
  },
  nav: {
    works: 'Works',
    thoughts: 'Thoughts',
    studio: 'Studio',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
  },
  footer: { name: 'Andrey Matorin', tagline: 'Painting. Thoughts. Presence.' },
  home: {
    eyebrow: 'Paintings by Andrey Matorin',
    nameLines: ['Andrey', 'Matorin'],
    quote: '“I paint only to understand what I am thinking about.”',
    ctaWorks: 'View works',
    heroAlt: '“Awakening” on an easel',
    heroTitle: 'Awakening, 2026',
    heroMaterials: 'Acrylic, mixed media · 50 × 50 cm',
    manifesto: 'Painting as a way to hear yourself.',
    featuredTitle: 'Selected works',
    allWorks: 'All works',
    seriesTitle: 'Two series',
    seriesSubtitle: 'Different forms of one conversation',
    series: { energy: 'Energy', flowers: 'Flowers' },
    seriesNotes: { energy: 'Movement and inner states', flowers: 'Natural form and feeling' },
    seriesAlt: { energy: 'Crossroads — Energy series', flowers: 'Night Lanterns — Flowers series' },
    thoughtsEyebrow: 'From the artist’s thoughts',
    thoughtsQuote: '“Emptiness is part of art: it gives viewers room to think about what is there and why.”',
    readThoughts: 'Read thoughts',
    studioTitle: 'Studio',
    studioAlt: 'Andrey Matorin with his paintings in the studio',
    studioEyebrow: 'Close to the artist',
    studioLines: ['Paintings, thoughts', 'and the space', 'where they', 'appear.'],
    studioLink: 'Step into the studio',
  },
  works: {
    metaTitle: 'Works',
    eyebrow: 'Painting',
    title: 'Works',
    intro: ['Two series. Different states.', 'Every painting has its own rhythm.'],
    loading: 'Loading works…',
    note: 'Price and availability are discussed individually.',
    filterLabel: 'Choose a series',
    all: 'All works',
  },
  work: {
    back: 'All works',
    year: 'Year',
    size: 'Size',
    medium: 'Medium',
    price: 'Price on request',
    ask: 'Ask about the price',
    secondary: 'Availability is confirmed with the artist.',
    sameSeries: 'More from this series',
    notFound: 'Work not found',
  },
  thoughts: {
    metaTitle: 'Thoughts',
    metaDescription: 'Andrey Matorin on painting, time, inner states and the uniqueness of every work.',
    eyebrow: 'Notes by Andrey Matorin',
    title: 'Thoughts on paper',
    intro: ['On inner states, silence', 'and the uniqueness of every painting.'],
    statementTitle: 'On why I paint',
    fullText: 'Full artist statement',
    earlierTitle: 'A few more thoughts',
    back: 'Back to the paintings',
  },
  studio: {
    metaTitle: 'About the artist and studio',
    metaDescription: 'Andrey Matorin on abstract painting, mixed media and art as a way to understand oneself.',
    eyebrow: 'Andrey Matorin',
    title: 'Studio',
    intro: ['A place where a thought', 'becomes painting.'],
    aboutLink: 'About the artist',
    coverAlt: 'Andrey Matorin in the studio',
    statementEyebrow: 'In his own words',
    statementTitle: 'About the artist',
    lead: '“I paint because I am, and I am here.”',
    thoughtsLink: 'Thoughts on paper',
    captionAwakening: '“Awakening” in the studio',
    captionDepth: '“Depth” in the studio',
    endLines: ['Let us continue', 'through the paintings.'],
    endLink: 'View works',
  },
  inquiry: {
    eyebrow: 'A personal conversation',
    title: 'Let’s talk about a painting',
    titleArtwork: 'Ask about the price',
    intro: 'If a work speaks to you, ask about its price and discuss the purchase with the artist.',
    introArtwork: 'Price and availability can be confirmed with the artist.',
    artwork: 'Painting',
    optional: '(optional)',
    none: 'Not selected',
    hidden: 'Leave this field empty',
    name: 'Your name',
    contact: 'Email or phone',
    message: 'Message',
    consent: 'I agree to my name, contact and message being passed to the artist via FormSubmit so that he can reply to my request.',
    send: 'Send request',
    sending: 'Sending…',
    price: 'Price on request',
    offline: 'No connection. Please connect to the internet and try again — your request has not been sent yet.',
    missing: 'Please enter your name and an email or phone number for a reply.',
    success: 'Thank you! Your request has been sent.',
    activation: 'Receiving messages from the site is still being activated, so your email will not arrive yet. Your text is saved in the form — please send it directly:',
    error: 'The service did not confirm sending. Your text is saved in the form. Try again or send it directly:',
    timeout: 'The service did not respond. Your text is saved in the form. Try again or send it directly:',
    fallback: 'Send this message to',
    mail: { name: 'Name', contact: 'Contact', painting: 'Painting', message: 'Message' },
  },
  gallery: { viewCloser: 'View closer', close: 'Close', photo: 'Photo', extra: ' — additional photo' },
  pwa: { region: 'Site app', install: 'Install site', update: 'A new version is available. Update' },
  notFound: { eyebrow: 'Page not found', title: 'Nothing here yet.', text: 'The work may be in another section.', link: 'View the paintings' },
};

const dictionaries: Record<Locale, typeof ru> = { ru, en };

export const ui = (locale: Locale) => dictionaries[locale];

// Russian keeps the original URLs; English lives under /en.
export const localePath = (locale: Locale, path = '/') =>
  locale === 'ru' ? path : path === '/' ? '/en' : `/en${path}`;

export const otherLocale = (locale: Locale): Locale => (locale === 'ru' ? 'en' : 'ru');

// Map the current pathname (without base path) to the same page in the other language.
export function alternateLocalePath(pathname: string): { href: string; locale: Locale } {
  const trimmed = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (trimmed === '/en' || trimmed.startsWith('/en/')) return { href: trimmed.slice(3) || '/', locale: 'ru' };
  return { href: trimmed === '/' ? '/en' : `/en${trimmed}`, locale: 'en' };
}

const quoted = (locale: Locale, text: string) => (locale === 'ru' ? `«${text}»` : `“${text}”`);

export const workTitleAlt = (locale: Locale, title: string) =>
  `${quoted(locale, title)} — ${locale === 'ru' ? 'Андрей Маторин' : 'Andrey Matorin'}`;

export const galleryImageAlt = (locale: Locale, title: string, additional = false) =>
  quoted(locale, title) + (additional ? ui(locale).gallery.extra : '');

export const galleryZoomLabel = (locale: Locale, title: string) =>
  locale === 'ru' ? `Увеличить изображение ${quoted(locale, title)}` : `Enlarge ${quoted(locale, title)}`;

export const seriesLinkLabel = (locale: Locale, name: string) =>
  locale === 'ru' ? `Серия ${quoted(locale, name)}` : `Series ${quoted(locale, name)}`;

export const inquirySubject = (locale: Locale, painting?: string) =>
  painting
    ? locale === 'ru'
      ? `Запрос о картине ${quoted(locale, painting)}`
      : `Inquiry about the painting ${quoted(locale, painting)}`
    : locale === 'ru'
      ? 'Сообщение с сайта Андрея Маторина'
      : 'Message from Andrey Matorin’s website';

export function workCount(locale: Locale, count: number): string {
  if (locale === 'en') return `${count} ${count === 1 ? 'work' : 'works'}`;
  const tens = count % 100;
  const ones = count % 10;
  const word = ones === 1 && tens !== 11 ? 'работа' : ones >= 2 && ones <= 4 && (tens < 12 || tens > 14) ? 'работы' : 'работ';
  return `${count} ${word}`;
}
