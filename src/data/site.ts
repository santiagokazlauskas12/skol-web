// Single source of truth for business data. Edit here, not in components.
// Contact data and hours come from the bar's public listings (Dec 2026).
// Menu items and promos are indicative: confirm with the bar before launch.

export const site = {
  name: 'SKÅL Craft Beer',
  shortName: 'SKÅL',
  tagline: 'Nos vemos en la Casona',
  founded: 2016,
  address: {
    street: 'Italia 460',
    neighborhood: 'Las Lomitas',
    city: 'Lomas de Zamora',
    region: 'Buenos Aires',
    postalCode: 'B1832',
    country: 'AR',
  },
  geo: { lat: -34.765995, lng: -58.401846 },
  phoneDisplay: '11 5455-0596',
  phoneE164: '+541154550596',
  whatsapp: '5491154550596',
  email: 'sklcraftbeer@gmail.com',
  instagram: 'https://www.instagram.com/sklcraftbeer/',
  instagramHandle: '@sklcraftbeer',
  facebook: 'https://www.facebook.com/sklcraftbeer',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=SK%C3%85L+Craft+Beer+Italia+460+Lomas+de+Zamora',
  mapsEmbed: 'https://www.google.com/maps?q=SK%C3%85L+Craft+Beer,+Italia+460,+Lomas+de+Zamora&z=16&output=embed',
};

export const wa = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const waReserva = wa('¡Hola Skål! Quiero reservar una mesa en la Casona 🍻');
export const waEvento = wa('¡Hola Skål! Quiero festejar un cumple / evento en la Casona. ¿Me pasan info?');
export const waCarta = wa('¡Hola Skål! ¿Me pasan la carta completa con precios?');

// 0 = Sunday … 6 = Saturday. Close times past midnight belong to the same night.
export const hours = [
  { day: 1, label: 'Lunes', open: '17:30', close: '01:30' },
  { day: 2, label: 'Martes', open: '17:30', close: '01:30' },
  { day: 3, label: 'Miércoles', open: '17:30', close: '01:30' },
  { day: 4, label: 'Jueves', open: '17:30', close: '02:30' },
  { day: 5, label: 'Viernes', open: '17:30', close: '03:30' },
  { day: 6, label: 'Sábado', open: '17:30', close: '03:30' },
  { day: 0, label: 'Domingo', open: '17:30', close: '01:30' },
];

export type MenuItem = { name: string; desc?: string; tag?: string };
export type MenuSection = { id: string; title: string; kicker: string; items: MenuItem[] };

export const menu: MenuSection[] = [
  {
    id: 'compartir',
    title: 'Para compartir',
    kicker: 'Al centro de la mesa',
    items: [
      { name: 'Rabas', desc: 'Doradas, con limón y alioli de la casa.', tag: 'Infaltable' },
      { name: 'Papas Skål', desc: 'Cheddar fundido, panceta crocante y verdeo.' },
      { name: 'Picada de la Casona', desc: 'Fiambres, quesos, aceitunas y pan de campo. Para la mesa larga.' },
      { name: 'Bastones de muzza', desc: 'Con salsa de tomate casera.' },
      { name: 'Aros de cebolla', desc: 'Rebozados en cerveza.' },
      { name: 'Nachos', desc: 'Cheddar, guacamole y pico de gallo.' },
    ],
  },
  {
    id: 'burgers',
    title: 'Hamburguesas',
    kicker: 'Con papas, siempre',
    items: [
      { name: 'La Casona', desc: 'Doble smash, cheddar, panceta, cebolla caramelizada y salsa Skål.', tag: 'Infaltable' },
      { name: 'Clásica', desc: 'Carne, queso, lechuga, tomate y mayo de la casa.' },
      { name: 'Lomitas', desc: 'Provoleta, rúcula, tomates secos y alioli.' },
      { name: 'Doble cheddar', desc: 'Dos medallones, doble cheddar, pepinos y mostaza.' },
      { name: 'Veggie', desc: 'Medallón de legumbres, queso, palta y tomate.' },
    ],
  },
  {
    id: 'pizzas',
    title: 'Pizzas',
    kicker: 'Grandes, de verdad',
    items: [
      { name: 'Muzzarella', desc: 'La de siempre. Aceitunas y orégano.', tag: 'Infaltable' },
      { name: 'Fugazzeta', desc: 'Cebolla, muzza y mucho queso.' },
      { name: 'Napolitana', desc: 'Tomate en rodajas, ajo y perejil.' },
      { name: 'Calabresa', desc: 'Longaniza, morrones asados y muzza.' },
      { name: 'Especial de la casa', desc: 'Jamón, morrones, huevo y aceitunas.' },
    ],
  },
  {
    id: 'birras',
    title: 'Cervezas',
    kicker: 'Tiradas como corresponde',
    items: [
      { name: 'Golden', desc: 'Rubia, liviana y fresca. La de arranque.' },
      { name: 'Honey', desc: 'Dulzona, con miel. Para no parar.' },
      { name: 'IPA', desc: 'Lupulada y amarga. Para los que saben.' },
      { name: 'APA', desc: 'Cítrica y aromática.' },
      { name: 'Scottish', desc: 'Roja, maltosa, caramelo.' },
      { name: 'Stout', desc: 'Negra, tostada, café y chocolate.' },
    ],
  },
  {
    id: 'tragos',
    title: 'Tragos',
    kicker: 'De la barra',
    items: [
      { name: 'Fernet con coca', desc: 'En copón. Como tiene que ser.', tag: 'Infaltable' },
      { name: 'Gin tonic', desc: 'Con pepino o cítricos.' },
      { name: 'Aperol spritz', desc: 'Para el patio.' },
      { name: 'Negroni', desc: 'Gin, vermut rosso y Campari.' },
      { name: 'Cuba libre', desc: 'Ron, cola y lima.' },
      { name: 'Sin alcohol', desc: 'Limonadas y tragos sin alcohol.' },
    ],
  },
];

// Promos confirmed by the bar (Dec 2026). days: 0 = Sunday … 6 = Saturday.
// `unit` renders small next to `big` (e.g. "$2000" + "off").
export const promos: {
  big: string;
  unit?: string;
  title: string;
  detail: string;
  when: string;
  days: number[];
  line: string;
}[] = [
  {
    big: '$2000',
    unit: 'off',
    title: 'Hamburguesas',
    detail: '$2000 off en todas las hamburguesas.',
    when: 'Domingo a miércoles',
    days: [0, 1, 2, 3],
    line: 'La de siempre, en la mesa de siempre.',
  },
  {
    big: '2×1',
    title: 'Fernet',
    detail: 'Copones de fernet 2×1.',
    when: 'Domingo y lunes',
    days: [0, 1],
    line: 'Domingo de 2×1 en la Casona.',
  },
  {
    big: '2×1',
    title: 'Gin',
    detail: 'Gin tonic 2×1.',
    when: 'Martes y miércoles',
    days: [2, 3],
    line: 'Cortá la semana con un brindis.',
  },
  {
    big: '2×1',
    title: 'Jueves de chicas',
    detail: '2×1 en fernet y gin.',
    when: 'Jueves',
    days: [4],
    line: 'Las chicas se juntan en la Casona.',
  },
  {
    big: '$3000',
    unit: 'off',
    title: 'Pizza metro y pico',
    detail: '$3000 off en pizza metro y pico. Copetes con $2000 off y copetones con $4000 off.',
    when: 'Viernes y sábado',
    days: [5, 6],
    line: 'El finde se festeja en la Casona.',
  },
];

export const moments = [
  'Primeras citas',
  'Cumpleaños',
  'After office',
  'Reencuentros',
  'Charlas largas',
  'Previas',
  'Despedidas',
  'Brindis inesperados',
];
