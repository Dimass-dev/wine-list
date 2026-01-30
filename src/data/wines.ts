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
    region: 'Bordeaux · Pauillac',
    subtitle: 'Gravel crests of the Left Bank along the Gironde',
    coordinates: '45°12′ N · 0°45′ W',
    soil: 'Deep Quaternary gravel over a clay-limestone subsoil',
    climate: 'Temperate Atlantic, sheltered by the Landes pine forest',
    signatureGrape: 'Cabernet Sauvignon, Merlot, Petit Verdot',
    bottleStyle: 'bordeaux',
    quote: 'An architecture of tannins shaped by time and sun-warmed gravel.',
    description:
      'The stony ridges of Pauillac absorb afternoon warmth and radiate it back to the vines after dusk. The result is wine of noble precision — layered with cassis, cedar, and graphite, built to evolve gracefully over decades.',
    elevation: '28 m above sea level',
  },
  {
    index: 'II',
    region: 'Bourgogne · Côte d’Or',
    subtitle: 'Limestone slopes of the Golden Hillside',
    coordinates: '47°13′ N · 4°58′ E',
    soil: 'Jurassic limestone, marl, and iron-rich Grand Cru climat clay',
    climate: 'Semi-continental with cool nights and delicate autumn mist',
    signatureGrape: 'Pinot Noir, Chardonnay',
    bottleStyle: 'burgundy',
    quote: 'Every parcel a few dozen paces wide speaks in its own unmistakable voice.',
    description:
      'In Bourgogne, terroir is elevated to an art form: micro-parcels known as climats translate subtle shifts in slope and bedrock into the glass. Silken texture, wild strawberry, white truffle, and luminous acidity create effortless poise.',
    elevation: '260–340 m above sea level',
  },
  {
    index: 'III',
    region: 'Alsace · Riquewihr',
    subtitle: 'Rain shadow of the Vosges mountain range',
    coordinates: '48°10′ N · 7°18′ E',
    soil: 'Granite, pink sandstone, and volcanic Grand Cru schist',
    climate: 'One of the driest, sunniest microclimates in northern Europe',
    signatureGrape: 'Riesling, Gewürztraminer, Pinot Gris',
    bottleStyle: 'alsace',
    quote: 'The crystalline clarity of mountain air captured in a single pour.',
    description:
      'The Vosges shield Alsace from Atlantic rain clouds, granting the vineyards a long, dry ripening season. Vibrant natural acidity and stony minerality yield razor-sharp, deeply gastronomic white wines.',
    elevation: '310 m above sea level',
  },
  {
    index: 'IV',
    region: 'Champagne · Côte des Blancs',
    subtitle: 'Chalk cellars of the ancient Belemnite seabed',
    coordinates: '48°58′ N · 4°00′ E',
    soil: 'Pure white fossilized chalk regulating moisture effortlessly',
    climate: 'Cool northern viticultural frontier — the secret to fine perlage',
    signatureGrape: 'Chardonnay, Pinot Noir, Pinot Meunier',
    bottleStyle: 'champagne',
    quote: 'Sunlight aged in the hushed stillness of subterranean chalk.',
    description:
      'Dozens of meters of ancient chalk act as a natural moisture reservoir while holding the cellars at an unwavering chill. Extended lees aging reveals warm brioche, acacia blossom, and taut chalky freshness.',
    elevation: '185 m above sea level',
  },
];

export const WINES: WineItem[] = [
  // WHITE WINES
  {
    id: 'chablis-les-clos',
    number: '01',
    name: 'Chablis Grand Cru “Les Clos”',
    producer: 'Domaine William Fèvre',
    region: 'Bourgogne',
    appellation: 'Chablis Grand Cru AOC',
    country: 'France',
    category: 'white',
    categoryLabel: 'White · Dry',
    vintage: 2020,
    grape: 'Chardonnay 100%',
    alcohol: '13.0%',
    servingTemp: '10–12 °C',
    decanting: '30 min',
    priceGlass: '€28',
    priceBottle: '€165',
    bottleStyle: 'burgundy',
    accentHex: '#C4A86B',
    shortNote: 'Oyster shell, white blossoms, lemon zest, and wet chalk.',
    sommelierNote:
      'A benchmark expression of the Kimmeridgian limestone of Les Clos. Taut and vertical, carrying a saline mineral finish balanced by subtle breadth from aging on fine lees in seasoned French oak.',
    aromas: ['Flint & Chalk', 'White Peach', 'Yuzu Zest', 'Hawthorn Blossom', 'Sea Breeze'],
    pairings: [
      'Fine de Claire Oysters',
      'Hand-Cut Sea Scallop Tartare',
      'Roasted Turbot with Saffron Cream',
    ],
    structure: { body: 65, acidity: 92, tannins: 8, minerality: 98 },
  },
  {
    id: 'meursault-perrieres',
    number: '02',
    name: 'Meursault 1er Cru “Les Perrières”',
    producer: 'Domaine Roulot',
    region: 'Bourgogne · Côte de Beaune',
    appellation: 'Meursault Premier Cru AOC',
    country: 'France',
    category: 'white',
    categoryLabel: 'White · Dry',
    vintage: 2019,
    grape: 'Chardonnay 100%',
    alcohol: '13.5%',
    servingTemp: '11–13 °C',
    decanting: '40 min',
    priceGlass: '€42',
    priceBottle: '€245',
    bottleStyle: 'burgundy',
    accentHex: '#B89655',
    shortNote: 'Toasted hazelnut, cultured butter, Williams pear, and stony limestone.',
    sommelierNote:
      'Often revered as the unofficial Grand Cru of Meursault. Beneath its silken, creamy texture lies a steely spine of acidity and a long, vibrant finish laced with roasted hazelnut.',
    aromas: ['Toasted Hazelnut', 'Ripe Pear', 'Warm Brioche', 'Acacia Honey', 'Limestone'],
    pairings: [
      'Chargrilled Langoustines',
      'White Truffle Risotto',
      '24-Month Aged Comté',
    ],
    structure: { body: 82, acidity: 84, tannins: 12, minerality: 90 },
  },
  {
    id: 'riesling-schlossberg',
    number: '03',
    name: 'Riesling Grand Cru “Schlossberg”',
    producer: 'Domaine Weinbach',
    region: 'Alsace',
    appellation: 'Alsace Grand Cru AOC',
    country: 'France',
    category: 'white',
    categoryLabel: 'White · Dry',
    vintage: 2021,
    grape: 'Riesling 100%',
    alcohol: '13.0%',
    servingTemp: '9–11 °C',
    decanting: '20 min',
    priceGlass: '€24',
    priceBottle: '€140',
    bottleStyle: 'alsace',
    accentHex: '#A6A268',
    shortNote: 'Ripe lime, crisp green apple, lemongrass, and granite freshness.',
    sommelierNote:
      'The steep granitic terraces of Schlossberg impart remarkable precision and aromatic purity. Lively and crystalline on the palate, unfolding layers of citrus peel, lemon verbena, and smoky minerality.',
    aromas: ['Green Lime', 'White Grapefruit', 'Lemon Verbena', 'Crushed Granite', 'Jasmine'],
    pairings: [
      'Sea Bream Crudo with Yuzu',
      'Duck Foie Gras Terrine',
      'White Asparagus with Mousseline Sauce',
    ],
    structure: { body: 58, acidity: 96, tannins: 5, minerality: 95 },
  },

  // ROSÉ WINES
  {
    id: 'garrus-provence',
    number: '04',
    name: 'Château d’Esclans “Garrus”',
    producer: 'Château d’Esclans',
    region: 'Provence',
    appellation: 'Côtes de Provence AOC',
    country: 'France',
    category: 'rose',
    categoryLabel: 'Rosé · Dry',
    vintage: 2021,
    grape: 'Grenache, Rolle (Vermentino)',
    alcohol: '14.0%',
    servingTemp: '10–12 °C',
    decanting: '15 min',
    priceGlass: '€32',
    priceBottle: '€190',
    bottleStyle: 'burgundy',
    accentHex: '#C58A80',
    shortNote: 'White nectarine, wild rosehip, vanilla bean, and sea salt.',
    sommelierNote:
      'An iconic gastronomic rosé sourced from century-old Grenache vines and fermented in large demi-muid oak casks. Rivals the depth and composure of fine white Bourgogne.',
    aromas: ['White Nectarine', 'Wild Rosehip', 'Sweet Almond', 'Crème Fraîche', 'Sea Salt'],
    pairings: [
      'Red Prawn Carpaccio',
      'Marseille-Style Bouillabaisse',
      'Roasted Sea Bass with Fennel',
    ],
    structure: { body: 72, acidity: 78, tannins: 18, minerality: 76 },
  },
  {
    id: 'bandol-tempier',
    number: '05',
    name: 'Bandol Rosé',
    producer: 'Domaine Tempier',
    region: 'Provence · Bandol',
    appellation: 'Bandol AOC',
    country: 'France',
    category: 'rose',
    categoryLabel: 'Rosé · Dry',
    vintage: 2022,
    grape: 'Mourvèdre 55%, Grenache 28%, Cinsault 17%',
    alcohol: '13.5%',
    servingTemp: '10–12 °C',
    decanting: '20 min',
    priceGlass: '€22',
    priceBottle: '€130',
    bottleStyle: 'bordeaux',
    accentHex: '#B8726E',
    shortNote: 'Pomegranate, pink grapefruit, garrigue herbs, and cracked white pepper.',
    sommelierNote:
      'A Mediterranean benchmark from the Peyraud estate. Savory and structured with the backbone of a red wine and the lift of sea air — an effortless companion to sunlit coastal cuisine and hearth-grilled dishes.',
    aromas: ['Pomegranate Seeds', 'Blood Orange', 'Thyme & Rosemary', 'White Pepper', 'Flint'],
    pairings: [
      'Charcoal-Grilled Octopus',
      'Provençal Ratatouille with Chèvre',
      'Pan-Seared Red Mullet',
    ],
    structure: { body: 74, acidity: 82, tannins: 28, minerality: 80 },
  },
  {
    id: 'tavel-la-mordoree',
    number: '06',
    name: 'Tavel “La Reine des Bois”',
    producer: 'Domaine de la Mordorée',
    region: 'Rhône Valley',
    appellation: 'Tavel AOC',
    country: 'France',
    category: 'rose',
    categoryLabel: 'Rosé · Dry',
    vintage: 2022,
    grape: 'Grenache, Clairette, Syrah, Cinsault',
    alcohol: '14.0%',
    servingTemp: '11–13 °C',
    decanting: '15 min',
    priceGlass: '€19',
    priceBottle: '€115',
    bottleStyle: 'burgundy',
    accentHex: '#A9555A',
    shortNote: 'Ripe raspberry, wild strawberry, dried fig, and sun-warmed river stone.',
    sommelierNote:
      'Hailed as the “King of Rosés” from the storied Tavel appellation. Deep ruby-coral in the glass, pairing lush red-berry generosity with velvety weight and a noble almond-skin finish.',
    aromas: ['Wild Strawberry', 'Red Currant', 'Spiced Fig', 'Lavender', 'Warm Stone'],
    pairings: [
      'Seared Duck Breast with Cherry Jus',
      'Bluefin Tuna Tartare',
      'Aged Sainte-Maure Goat Cheese',
    ],
    structure: { body: 78, acidity: 75, tannins: 32, minerality: 72 },
  },

  // RED WINES
  {
    id: 'pauillac-pichon',
    number: '07',
    name: 'Pauillac 2ème Grand Cru Classé',
    producer: 'Château Pichon Longueville Baron',
    region: 'Bordeaux · Médoc',
    appellation: 'Pauillac AOC',
    country: 'France',
    category: 'red',
    categoryLabel: 'Red · Dry',
    vintage: 2016,
    grape: 'Cabernet Sauvignon 85%, Merlot 15%',
    alcohol: '13.5%',
    servingTemp: '16–18 °C',
    decanting: '60 min',
    priceGlass: '€46',
    priceBottle: '€275',
    bottleStyle: 'bordeaux',
    accentHex: '#5A1624',
    shortNote: 'Blackcurrant, cedar box, graphite, tobacco leaf, and dark cocoa.',
    sommelierNote:
      'From the extraordinary 2016 vintage. Monumental Pauillac architecture with finely chiseled tannins, velvety depth, and an aristocratic finish that lingers effortlessly for a full minute.',
    aromas: ['Crème de Cassis', 'Lebanese Cedar', 'Graphite', 'Dark Chocolate', 'Violet'],
    pairings: [
      'Herb-Crusted Pauillac Rack of Lamb',
      'Chateaubriand Tenderloin',
      'Truffled Brie de Meaux',
    ],
    structure: { body: 95, acidity: 78, tannins: 92, minerality: 82 },
  },
  {
    id: 'gevrey-chambertin',
    number: '08',
    name: 'Gevrey-Chambertin “Vieilles Vignes”',
    producer: 'Domaine Denis Bachelet',
    region: 'Bourgogne · Côte de Nuits',
    appellation: 'Gevrey-Chambertin AOC',
    country: 'France',
    category: 'red',
    categoryLabel: 'Red · Dry',
    vintage: 2018,
    grape: 'Pinot Noir 100%',
    alcohol: '13.5%',
    servingTemp: '15–17 °C',
    decanting: '45 min',
    priceGlass: '€39',
    priceBottle: '€230',
    bottleStyle: 'burgundy',
    accentHex: '#6E1E2B',
    shortNote: 'Ripe Morello cherry, forest floor, rose petal, sandalwood, and black truffle.',
    sommelierNote:
      'Old vines in the Côte de Nuits yield a Pinot Noir of arresting purity and silk. Its kaleidoscopic bouquet evolves in the glass every ten minutes — moving from crushed red berries to warm exotic spice.',
    aromas: ['Morello Cherry', 'Rose Petal', 'Autumn Forest Floor', 'Sandalwood', 'Black Truffle'],
    pairings: [
      'Venison Loin with Blackberry Reduction',
      'Duck Confit with Roasted Figs',
      'Wild Mushroom Consommé',
    ],
    structure: { body: 76, acidity: 86, tannins: 68, minerality: 84 },
  },
  {
    id: 'barolo-cannubi',
    number: '09',
    name: 'Barolo DOCG “Cannubi”',
    producer: 'Giacomo Borgogno & Figli',
    region: 'Piedmont',
    appellation: 'Barolo DOCG',
    country: 'Italy',
    category: 'red',
    categoryLabel: 'Red · Dry',
    vintage: 2017,
    grape: 'Nebbiolo 100%',
    alcohol: '14.5%',
    servingTemp: '17–18 °C',
    decanting: '90 min',
    priceGlass: '€35',
    priceBottle: '€210',
    bottleStyle: 'burgundy',
    accentHex: '#4A121C',
    shortNote: 'Dried rose, marasca cherry, licorice, supple leather, and Piedmontese truffle.',
    sommelierNote:
      'Cannubi is the oldest historic cru of Barolo. Traditional maturation in large Slavonian oak botti preserves its translucent garnet hue while uniting sculptural power with ethereal elegance.',
    aromas: ['Dried Rose', 'Candied Cherry', 'Licorice Root', 'Warm Leather', 'White Truffle'],
    pairings: [
      'Tajarin with Alba White Truffle',
      'Brasato al Barolo',
      '36-Month Parmigiano Reggiano',
    ],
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
    label: 'White Wines',
    subtitle: 'Mineral purity and luminance from limestone terroirs',
    bg: '#F6F1E3',
    text: '#1B1716',
    muted: '#5D544A',
    accent: '#8D6F3E',
    badgeBg: 'rgba(141, 111, 62, 0.12)',
  },
  rose: {
    label: 'Rosé Wines',
    subtitle: 'Gastronomic depth shaped by sun-drenched slopes and sea breeze',
    bg: '#F2E4E1',
    text: '#1F1617',
    muted: '#654F52',
    accent: '#9A4A50',
    badgeBg: 'rgba(154, 74, 80, 0.12)',
  },
  red: {
    label: 'Red Wines',
    subtitle: 'Grand Cru stature, sculpted tannins, and the quiet power of time',
    bg: '#EBE0DE',
    text: '#1B1716',
    muted: '#574648',
    accent: '#4A121C',
    badgeBg: 'rgba(74, 18, 28, 0.12)',
  },
};
