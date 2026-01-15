import type { BottleSilhouette, WineCategory } from '../types/scroll';

export interface WineItem {
  id: string;
  number: string;
  name: string;
  producer: string;
  region: string;
  appellation: string;
  country: string;
  category: WineCategory;
  categoryLabel: string;
  vintage: number;
  grape: string;
  alcohol: string;
  servingTemp: string;
  decanting: string;
  priceGlass: string;
  priceBottle: string;
  bottleStyle: BottleSilhouette;
  accentHex: string;
  shortNote: string;
  sommelierNote: string;
  aromas: string[];
  pairings: string[];
  structure: {
    body: number;
    acidity: number;
    tannins: number;
    minerality: number;
  };
}

export interface TerroirChapter {
  index: string;
  region: string;
  subtitle: string;
  coordinates: string;
  soil: string;
  climate: string;
  signatureGrape: string;
  bottleStyle: BottleSilhouette;
  quote: string;
  description: string;
  elevation: string;
}

export const TERROIR_CHAPTERS: TerroirChapter[] = [
  {
    index: 'I',
    region: 'Бордо · Пойяк',
    subtitle: 'Гравийные холмы левого берега Жиронды',
    coordinates: '45°12′ с. ш. · 0°45′ з. д.',
    soil: 'Глубокий четвертичный гравий поверх глинисто-известняковой подушки',
    climate: 'Мягкий атлантический, защищённый сосновыми лесами Ландов',
    signatureGrape: 'Каберне Совиньон, Мерло, Пти Вердо',
    bottleStyle: 'bordeaux',
    quote: 'Архитектура танинов, выстроенная временем и тёплым гравием.',
    description:
      'Каменистые холмы Пойяка аккумулируют дневное тепло и отдают его лозам после заката. Так рождаются вина благородной строгости — с оттенками чёрной смородины, кедра и графита, способные развиваться десятилетиями.',
    elevation: '28 м над уровнем моря',
  },
  {
    index: 'II',
    region: 'Бургундия · Кот-д’Ор',
    subtitle: 'Известняковые склоны «Золотого берега»',
    coordinates: '47°13′ с. ш. · 4°58′ в. д.',
    soil: 'Юрский известняк, мергель и железистая глина клима Гран Крю',
    climate: 'Полуконтинентальный с прохладными ночами и тонкой осенней росой',
    signatureGrape: 'Пино Нуар, Шардоне',
    bottleStyle: 'burgundy',
    quote: 'Каждый участок шириной в десятки шагов говорит собственным голосом.',
    description:
      'В Бургундии терруар возведён в абсолют: микроучастки клима передают тончайшие нюансы почвы и экспозиции склона. Шёлковая текстура, лесная земляника, белый трюфель и живая кислотность создают неповторимую грацию.',
    elevation: '260–340 м над уровнем моря',
  },
  {
    index: 'III',
    region: 'Эльзас · Риквир',
    subtitle: 'Дождевая тень горного хребта Вогезы',
    coordinates: '48°10′ с. ш. · 7°18′ в. д.',
    soil: 'Гранит, розовый песчаник и вулканические сланцы Гран Крю',
    climate: 'Один из самых сухих и солнечных микроклиматов Северной Европы',
    signatureGrape: 'Рислинг, Гевюрцтраминер, Пино Гри',
    bottleStyle: 'alsace',
    quote: 'Кристальная чистота горного воздуха, запечатлённая в капле.',
    description:
      'Вогезы удерживают дождевые облака, даря виноградникам Эльзаса долгое сухое созревание. Высокая природная кислотность и сланцевая минеральность формируют безупречно стройные, гастрономичные белые вина.',
    elevation: '310 м над уровнем моря',
  },
  {
    index: 'IV',
    region: 'Шампань · Кот-де-Блан',
    subtitle: 'Меловые подземелья Белемнитового моря',
    coordinates: '48°58′ с. ш. · 4°00′ в. д.',
    soil: 'Чистый белый мел с окаменелостями, идеально регулирующий влагу',
    climate: 'Прохладный северный край виноделия — секрет тонкого перляжа',
    signatureGrape: 'Шардоне, Пино Нуар, Пино Менье',
    bottleStyle: 'champagne',
    quote: 'Свет, выдержанный в тишине меловых погребов.',
    description:
      'Десятки метров древнего мела служат природным резервуаром влаги и хранят стабильную прохладу погребов. Длительная выдержка на осадке рождает бриошь, цвет акации и тончайшую меловую свежесть.',
    elevation: '185 м над уровнем моря',
  },
];

export const WINES: WineItem[] = [
  // WHITE WINES
  {
    id: 'chablis-les-clos',
    number: '01',
    name: 'Chablis Grand Cru «Les Clos»',
    producer: 'Domaine William Fèvre',
    region: 'Бургундия',
    appellation: 'Chablis Grand Cru AOC',
    country: 'Франция',
    category: 'white',
    categoryLabel: 'Белое · Сухое',
    vintage: 2020,
    grape: 'Шардоне 100%',
    alcohol: '13.0%',
    servingTemp: '10–12 °C',
    decanting: '30 мин',
    priceGlass: '2 450 ₽',
    priceBottle: '14 800 ₽',
    bottleStyle: 'burgundy',
    accentHex: '#C4A86B',
    shortNote: 'Устричная раковина, белые цветы, лимонная цедра и влажный мел.',
    sommelierNote:
      'Эталонное выражение киммериджского известняка «Ле Кло». Строгое, вертикальное вино с солёным минеральным шлейфом и благородным объёмом после выдержки на тонком осадке в старом французском дубе.',
    aromas: ['Кремний и мел', 'Белый персик', 'Цедра юдзу', 'Цвет боярышника', 'Морской бриз'],
    pairings: ['Устрицы Фин де Клер', 'Тартар из морского гребешка', 'Тюрбо в сливочном соусе с шафраном'],
    structure: { body: 65, acidity: 92, tannins: 8, minerality: 98 },
  },
  {
    id: 'meursault-perrieres',
    number: '02',
    name: 'Meursault 1er Cru «Les Perrières»',
    producer: 'Domaine Roulot',
    region: 'Бургундия · Кот-де-Бон',
    appellation: 'Meursault Premier Cru AOC',
    country: 'Франция',
    category: 'white',
    categoryLabel: 'Белое · Сухое',
    vintage: 2019,
    grape: 'Шардоне 100%',
    alcohol: '13.5%',
    servingTemp: '11–13 °C',
    decanting: '40 мин',
    priceGlass: '3 600 ₽',
    priceBottle: '21 900 ₽',
    bottleStyle: 'burgundy',
    accentHex: '#B89655',
    shortNote: 'Обжаренный фундук, сливочное масло, груша Вильямс и пряный известняк.',
    sommelierNote:
      '«Ле Перьер» называют неофициальным Гран Крю Мерсо. За шелковистой кремовой текстурой скрывается стальной стержень кислотности и долгое, вибрирующее послевкусие с нотами лесного ореха.',
    aromas: ['Фундук', 'Спелая груша', 'Тёплая бриошь', 'Акациевый мёд', 'Известняк'],
    pairings: ['Лангустины на гриле', 'Ризотто с белым трюфелем', 'Выдержанный сыр Конте 24 мес.'],
    structure: { body: 82, acidity: 84, tannins: 12, minerality: 90 },
  },
  {
    id: 'riesling-schlossberg',
    number: '03',
    name: 'Riesling Grand Cru «Schlossberg»',
    producer: 'Domaine Weinbach',
    region: 'Эльзас',
    appellation: 'Alsace Grand Cru AOC',
    country: 'Франция',
    category: 'white',
    categoryLabel: 'Белое · Сухое',
    vintage: 2021,
    grape: 'Рислинг 100%',
    alcohol: '13.0%',
    servingTemp: '9–11 °C',
    decanting: '20 мин',
    priceGlass: '2 100 ₽',
    priceBottle: '12 600 ₽',
    bottleStyle: 'alsace',
    accentHex: '#A6A268',
    shortNote: 'Спелый лайм, зелёное яблоко, лемонграсс и гранитная свежесть.',
    sommelierNote:
      'Крутые гранитные террасы Шлоссберга дарят вину исключительную точность и ароматную чистоту. Упругий, звенящий вкус раскрывается оттенками цитрусовой цедры, вербены и тонкой дымной минеральности.',
    aromas: ['Зелёный лайм', 'Белый грейпфрут', 'Вербена', 'Гранит', 'Жасмин'],
    pairings: ['Крудо из дорадо с юдзу', 'Террин из фуа-гра', 'Спаржа с соусом муслин'],
    structure: { body: 58, acidity: 96, tannins: 5, minerality: 95 },
  },

  // ROSÉ WINES
  {
    id: 'garrus-provence',
    number: '04',
    name: 'Château d’Esclans «Garrus»',
    producer: 'Château d’Esclans',
    region: 'Прованс',
    appellation: 'Côtes de Provence AOC',
    country: 'Франция',
    category: 'rose',
    categoryLabel: 'Розовое · Сухое',
    vintage: 2021,
    grape: 'Гренаш, Роль (Верментино)',
    alcohol: '14.0%',
    servingTemp: '10–12 °C',
    decanting: '15 мин',
    priceGlass: '2 850 ₽',
    priceBottle: '17 200 ₽',
    bottleStyle: 'burgundy',
    accentHex: '#C58A80',
    shortNote: 'Белый нектарин, лепестки шиповника, ванильный стручок и морская соль.',
    sommelierNote:
      'Культовое гастрономическое розе со столетних лоз Гренаша, ферментированное в больших дубовых деми-мюидах. По глубине и благородству сопоставимо с лучшими белыми винами Бургундии.',
    aromas: ['Белый нектарин', 'Дикий шиповник', 'Сладкий миндаль', 'Сливочный крем', 'Соль'],
    pairings: ['Карпаччо из красной креветки', 'Буйабес по-марсельски', 'Запечённый сибас с фенхелем'],
    structure: { body: 72, acidity: 78, tannins: 18, minerality: 76 },
  },
  {
    id: 'bandol-tempier',
    number: '05',
    name: 'Bandol Rosé',
    producer: 'Domaine Tempier',
    region: 'Прованс · Бандоль',
    appellation: 'Bandol AOC',
    country: 'Франция',
    category: 'rose',
    categoryLabel: 'Розовое · Сухое',
    vintage: 2022,
    grape: 'Мурведр 55%, Гренаш 28%, Сенсо 17%',
    alcohol: '13.5%',
    servingTemp: '10–12 °C',
    decanting: '20 мин',
    priceGlass: '1 950 ₽',
    priceBottle: '11 800 ₽',
    bottleStyle: 'bordeaux',
    accentHex: '#B8726E',
    shortNote: 'Гранат, розовый грейпфрут, прованские травы и тонкий перец.',
    sommelierNote:
      'Икона Средиземноморья от семьи Пейро. Пряное, структурное розе с характером красного вина и свежестью морского бриза: идеально сопровождает сложную южную кухню и блюда на открытом огне.',
    aromas: ['Зёрна граната', 'Красный апельсин', 'Тимьян и розмарин', 'Белый перец', 'Кремний'],
    pairings: ['Осьминог на углях', 'Рататуй с козьим сыром', 'Филе красной кефали'],
    structure: { body: 74, acidity: 82, tannins: 28, minerality: 80 },
  },
  {
    id: 'tavel-la-mordoree',
    number: '06',
    name: 'Tavel «La Reine des Bois»',
    producer: 'Domaine de la Mordorée',
    region: 'Долина Роны',
    appellation: 'Tavel AOC',
    country: 'Франция',
    category: 'rose',
    categoryLabel: 'Розовое · Сухое',
    vintage: 2022,
    grape: 'Гренаш, Клерет, Сира, Сенсо',
    alcohol: '14.0%',
    servingTemp: '11–13 °C',
    decanting: '15 мин',
    priceGlass: '1 750 ₽',
    priceBottle: '10 400 ₽',
    bottleStyle: 'burgundy',
    accentHex: '#A9555A',
    shortNote: 'Спелая малина, дикая земляника, сушёный инжир и тёплая галька.',
    sommelierNote:
      '«Король розовых вин» из легендарного аппелласьона Тавель. Глубокий рубиново-коралловый оттенок, сочная ягодная палитра и бархатистая плотность с благородной горчинкой миндальной кожицы.',
    aromas: ['Лесная земляника', 'Красная смородина', 'Пряный инжир', 'Лаванда', 'Тёплый камень'],
    pairings: ['Утиная грудка с вишнёвым жу', 'Тартар из тунца Bluefin', 'Мягкий сыр Сент-Мор'],
    structure: { body: 78, acidity: 75, tannins: 32, minerality: 72 },
  },

  // RED WINES
  {
    id: 'pauillac-pichon',
    number: '07',
    name: 'Pauillac 2ème Grand Cru Classé',
    producer: 'Château Pichon Longueville Baron',
    region: 'Бордо · Медок',
    appellation: 'Pauillac AOC',
    country: 'Франция',
    category: 'red',
    categoryLabel: 'Красное · Сухое',
    vintage: 2016,
    grape: 'Каберне Совиньон 85%, Мерло 15%',
    alcohol: '13.5%',
    servingTemp: '16–18 °C',
    decanting: '60 мин',
    priceGlass: '3 900 ₽',
    priceBottle: '24 500 ₽',
    bottleStyle: 'bordeaux',
    accentHex: '#5A1624',
    shortNote: 'Чёрная смородина, кедровая шкатулка, графит, табачный лист и какао.',
    sommelierNote:
      'Выдающийся миллезим 2016 года. Монументальная архитектура Пойяка с мелкозернистыми, словно полированный камень, танинами, бархатной глубиной и аристократическим послевкусием длиной в минуту.',
    aromas: ['Крем-де-кассис', 'Ливанский кедр', 'Графит', 'Тёмный шоколад', 'Фиалка'],
    pairings: ['Каре ягнёнка Пойяк с травами', 'Стейк Шатобриан', 'Выдержанный Бри де Мо с трюфелем'],
    structure: { body: 95, acidity: 78, tannins: 92, minerality: 82 },
  },
  {
    id: 'gevrey-chambertin',
    number: '08',
    name: 'Gevrey-Chambertin «Vieilles Vignes»',
    producer: 'Domaine Denis Bachelet',
    region: 'Бургундия · Кот-де-Нюи',
    appellation: 'Gevrey-Chambertin AOC',
    country: 'Франция',
    category: 'red',
    categoryLabel: 'Красное · Сухое',
    vintage: 2018,
    grape: 'Пино Нуар 100%',
    alcohol: '13.5%',
    servingTemp: '15–17 °C',
    decanting: '45 мин',
    priceGlass: '3 400 ₽',
    priceBottle: '20 800 ₽',
    bottleStyle: 'burgundy',
    accentHex: '#6E1E2B',
    shortNote: 'Спелая вишня Морелло, подлесок, роза, сандал и чёрный трюфель.',
    sommelierNote:
      'Старые лозы Кот-де-Нюи дарят Пино Нуар поразительной чистоты и шелковистости. Многослойный букет раскрывается в бокале каждые десять минут — от красных ягод до тёплых восточных специй.',
    aromas: ['Вишня Морелло', 'Лепесток розы', 'Осенний подлесок', 'Сандал', 'Чёрный трюфель'],
    pairings: ['Филе оленя с ежевичным соусом', 'Утка конфи с инжиром', 'Грибное консоме'],
    structure: { body: 76, acidity: 86, tannins: 68, minerality: 84 },
  },
  {
    id: 'barolo-cannubi',
    number: '09',
    name: 'Barolo DOCG «Cannubi»',
    producer: 'Giacomo Borgogno & Figli',
    region: 'Пьемонт',
    appellation: 'Barolo DOCG',
    country: 'Италия',
    category: 'red',
    categoryLabel: 'Красное · Сухое',
    vintage: 2017,
    grape: 'Неббиоло 100%',
    alcohol: '14.5%',
    servingTemp: '17–18 °C',
    decanting: '90 мин',
    priceGlass: '3 100 ₽',
    priceBottle: '18 900 ₽',
    bottleStyle: 'burgundy',
    accentHex: '#4A121C',
    shortNote: 'Сушёная роза, вишнёвый ликёр, лакрица, кожа и пьемонтский трюфель.',
    sommelierNote:
      'Каннуби — старейшее историческое крю Бароло. Традиционная выдержка в больших бочках из славонского дуба сохраняет прозрачный гранатовый цвет и создаёт величие, сочетающее силу и хрупкую элегантность.',
    aromas: ['Увядшая роза', 'Засахаренная вишня', 'Лакрица', 'Тёплая кожа', 'Белый трюфель'],
    pairings: ['Таджарин с белым трюфелем Альбы', 'Бразато аль Бароло', 'Пармиджано Реджано 36 мес.'],
    structure: { body: 90, acidity: 88, tannins: 94, minerality: 86 },
  },
];

export const CATEGORY_THEMES: Record<
  WineCategory,
  {
    label: string;
    subtitle: string;
    bg: string;
    text: string;
    muted: string;
    accent: string;
    badgeBg: string;
  }
> = {
  white: {
    label: 'Белые вина',
    subtitle: 'Минеральная чистота и свет известняковых терруаров',
    bg: '#F6F1E3',
    text: '#1B1716',
    muted: '#5D544A',
    accent: '#8D6F3E',
    badgeBg: 'rgba(141, 111, 62, 0.12)',
  },
  rose: {
    label: 'Розовые вина',
    subtitle: 'Гастрономическая глубина южных склонов и морского бриза',
    bg: '#F2E4E1',
    text: '#1F1617',
    muted: '#654F52',
    accent: '#9A4A50',
    badgeBg: 'rgba(154, 74, 80, 0.12)',
  },
  red: {
    label: 'Красные вина',
    subtitle: 'Величие Гран Крю, благородный танин и сила времени',
    bg: '#EBE0DE',
    text: '#1B1716',
    muted: '#574648',
    accent: '#4A121C',
    badgeBg: 'rgba(74, 18, 28, 0.12)',
  },
};
