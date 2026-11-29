// ============================================================
//  EDIT YOUR PRODUCTS HERE  (prices are placeholders)
//  cats: lippan | pipe | diwali | fur | accessories
//  accessories also need  sub: khan-earrings | khan-necklace | paithani-earrings | pipe-accessories
//  Images live in /public/images — replace with your real photos
//  (keep the same file name, or change `img` below)
// ============================================================
export const WA_NUMBER = '919834447639';
export const INSTA_URL = 'https://www.instagram.com/kalasparsh.byvaish/';

export const CATS = {
  lippan: 'Lippan Art',
  pipe: 'Pipe Cleaner',
  diwali: 'Diwali Special',
  fur: 'Fur Woolen',
  accessories: 'Accessories',
};

// The 4 types of accessories (shown as filter chips on /shop/accessories)
export const ACC_TYPES = {
  'khan-earrings': 'Khan Earrings',
  'khan-necklace': 'Khan Necklace Sets',
  'paithani-earrings': 'Paithani Earrings',
  'pipe-accessories': 'Pipe Cleaner Accessories',
};

export const CATEGORIES = [
  { key: 'lippan', name: 'Lippan Art', deva: 'लिप्पन', num: '01 / 04', cls: 'c-lippan', imgs: ['lippan-collection', 'lippan-diamond-green'],
    blurb: "Kutch's traditional mud-and-mirror craft, reimagined as tealight plates and coasters. Every tiny mirror is hand-placed to catch candlelight from every angle." },
  { key: 'pipe', name: 'Pipe Cleaner Crafts', deva: 'मखमली', num: '02 / 04', cls: 'c-pipe', imgs: ['lotus-tealight-pink', 'flower-tealight-pink'],
    blurb: 'Soft, velvety and impossibly detailed. Lotuses, blooms and shubh-labh hangings, shaped petal by petal and finished with pearls.' },
  { key: 'diwali', name: 'Diwali Special', deva: 'दीपावली', num: '03 / 04', cls: 'c-diwali', imgs: ['hanging-lotus', 'lotus-tealight-red'],
    blurb: 'Diyas that bloom, lotuses that glow, rangolis that never smudge. Our festive edit for the brightest night of the year.' },
  { key: 'fur', name: 'Fur Woolen', deva: 'ऊन', num: '04 / 04', cls: 'c-fur', imgs: ['rangoli-peacock', 'rangoli-swastik'],
    blurb: 'All the colour of a rangoli, none of the sweeping. Soft fur-woolen mats you lay out every festival — and roll up for the next one.' },
];

export const PRODUCTS = [
  { id:'lotus-pink',      name:'Rani Pink Lotus Tealight',            cats:['pipe','diwali'],    price:349,  note:'Single · pearl-tipped petals', img:'/images/lotus-tealight-pink.jpg',   tint:'#F7B6D2' },
  { id:'shubh-labh',      name:'Shubh Labh Lotus Hangings',           cats:['pipe','diwali'],    price:699,  note:'Pair · pearl tassels',          img:'/images/shubh-labh.jpg',            tint:'#E9A6D8' },
  { id:'bloom-set',       name:'Bloom Tealight Holders',              cats:['pipe','diwali'],    price:899,  note:'Set of 4 · pink & green',       img:'/images/flower-tealight-set.jpg',   tint:'#BFE3C9' },
  { id:'bloom-green',     name:'Emerald Bloom Tealights',             cats:['pipe'],             price:449,  note:'Pair · pearl ring',             img:'/images/flower-tealight-green.jpg', tint:'#A9D5B5' },
  { id:'bloom-pink',      name:'Coral Bloom Tealights',               cats:['pipe'],             price:449,  note:'Pair · pearl ring',             img:'/images/flower-tealight-pink.jpg',  tint:'#FBC0C8' },
  { id:'lotus-red',       name:'Sindoor Lotus Tealights',             cats:['pipe','diwali'],    price:649,  note:'Pair · pearl-tipped petals',    img:'/images/lotus-tealight-red.jpg',    tint:'#F4B0B0' },
  { id:'hanging-lotus',   name:'Glowing Lotus Hanging Candle Holder', cats:['diwali','pipe'],    price:999,  note:'Pair · pearl strings',          img:'/images/hanging-lotus.jpg',         tint:'#F9D59B' },
  // ---- PIPE CLEANER FLOWERS (photos: public/images/WhatsApp Image 2026-11-29 ...) ----
  { id:'pearl-blossom-pink', name:'Pearl Blossom — Rani Pink', cats:['pipe'], price:599, note:'Pearl ring · pearl-tipped petals', img:'/images/WhatsApp%20Image%202026-11-.jpeg', tint:'#F59BC6' },
  { id:'pearl-blossom-orange', name:'Pearl Blossom — Sunset Orange', cats:['pipe'], price:599, note:'Pearl ring · pearl-tipped petals', img:'/images/WhatsApp%20Image%202026-11-29%20a.jpeg', tint:'#F9B26B' },
  { id:'pearl-blossom-yellow', name:'Pearl Blossom — Marigold Yellow', cats:['pipe'], price:599, note:'Pearl ring · pearl-tipped petals', img:'/images/WhatsApp%20Image%202026-11-29%20at%20.jpeg', tint:'#F9D96B' },
  { id:'pearl-blossom-baby', name:'Pearl Blossom — Baby Pink', cats:['pipe'], price:599, note:'Pearl ring · pearl-tipped petals', img:'/images/WhatsApp%20Image%202026-11-29%20at%201.jpeg', tint:'#F7C6DA' },
  { id:'pearl-blossom-red', name:'Pearl Blossom — Sindoor Red', cats:['pipe'], price:599, note:'Pearl ring · pearl-tipped petals', img:'/images/WhatsApp%20Image%202026-11-29.jpeg', tint:'#E57373' },
  { id:'velvet-blossom-pink', name:'Velvet Blossom — Rani Pink', cats:['pipe'], price:499, note:'Pearl-tipped petals · handmade', img:'/images/WhatsApp%20Image%202026-11-29%20at%201.05.jpeg', tint:'#F59BC6' },
  { id:'velvet-blossom-orange', name:'Velvet Blossom — Sunset Orange', cats:['pipe'], price:499, note:'Pearl-tipped petals · handmade', img:'/images/WhatsApp%20Image%202026-11-29%20at%201.04.59%20A.jpeg', tint:'#F9B26B' },
  { id:'velvet-blossom-yellow', name:'Velvet Blossom — Marigold Yellow', cats:['pipe'], price:499, note:'Pearl-tipped petals · handmade', img:'/images/WhatsApp%20Image%202026-11-29%20at%201.04.59%20AM.jpeg', tint:'#F9D96B' },
  { id:'velvet-blossom-baby', name:'Velvet Blossom — Baby Pink', cats:['pipe'], price:499, note:'Pearl-tipped petals · handmade', img:'/images/WhatsApp%20Image%202026-11-29%20at%201.05.0.jpeg', tint:'#F7C6DA' },
  { id:'velvet-blossom-red', name:'Velvet Blossom — Sindoor Red', cats:['pipe'], price:499, note:'Pearl-tipped petals · handmade', img:'/images/WhatsApp%20Image%202026-11-29%20at%201.04.59%20.jpeg', tint:'#E57373' },
  { id:'lippan-set',      name:'Festive Lippan Tealight Plates',      cats:['lippan','diwali'],  price:1499, note:'Set of 10 · mixed designs',     img:'/images/lippan-collection.jpg',     tint:'#FFD39A' },
  { id:'lippan-surya',    name:'Surya Lippan Plates',                 cats:['lippan'],           price:599,  note:'Set of 4 · mirror work',        img:'/images/lippan-surya-orange.jpg',   tint:'#FFC49B' },
  { id:'lippan-rani',     name:'Rani Pink Lippan Plates',             cats:['lippan'],           price:399,  note:'Pair · mirror work',            img:'/images/lippan-pink-square.jpg',    tint:'#F8B4D6' },
  { id:'lippan-sunray',   name:'Sun-Ray Round Lippan Plates',         cats:['lippan'],           price:399,  note:'Pair · mirror work',            img:'/images/lippan-red-round.jpg',      tint:'#F7A9A9' },
  { id:'lippan-diamond',  name:'Heritage Diamond Lippan Plates',      cats:['lippan'],           price:449,  note:'Pair · mirror work',            img:'/images/lippan-diamond-green.jpg',  tint:'#B8DDB0' },
  { id:'rangoli-surya',   name:'Surya Fur Woolen Rangoli',               cats:['fur','diwali'], price:1199, note:'Reusable · roll & store',       img:'/images/rangoli-star.jpg',          tint:'#FFE58A' },
  { id:'rangoli-marigold',name:'Marigold Fur Woolen Rangoli',            cats:['fur','diwali'], price:1399, note:'Pair · reusable',               img:'/images/rangoli-marigold.jpg',      tint:'#FFD36B' },
  { id:'rangoli-lotus',   name:'Lotus Fur Woolen Rangoli',               cats:['fur','diwali'], price:1399, note:'Pair · reusable',               img:'/images/rangoli-lotus.jpg',         tint:'#F9B5C4' },
  { id:'rangoli-peacock',  name:'Mor Peacock Fur Woolen Rangoli',      cats:['fur','diwali'],     price:1599, note:'Reusable · roll & store',       img:'/images/rangoli-peacock.jpg',       tint:'#F59BC6' },
  { id:'rangoli-swastik',  name:'Swastik Fur Woolen Rangoli',          cats:['fur','diwali'],     price:1499, note:'Reusable · roll & store',       img:'/images/rangoli-swastik.jpg',       tint:'#C9B6F2' },

  // ---- ACCESSORIES (add photos in /public/images/accessories/ with these exact names) ----
  { id:'khan-earrings',      name:'Khan Earrings',            cats:['accessories'],         sub:'khan-earrings',      price:299, note:'Pair · handmade',             img:'/images/accessories/khan-earrings.jpg',      tint:'#F7B6D2' },
  { id:'khan-necklace-set',  name:'Khan Necklace Set',        cats:['accessories'],         sub:'khan-necklace',      price:799, note:'Necklace + earrings',         img:'/images/accessories/khan-necklace-set.jpg',  tint:'#F9D59B' },
  { id:'paithani-earrings',  name:'Paithani Earrings',        cats:['accessories'],         sub:'paithani-earrings',  price:349, note:'Pair · paithani-inspired',    img:'/images/accessories/paithani-earrings.jpg',  tint:'#E9A6D8' },
  { id:'pipe-accessories',   name:'Pipe Cleaner Accessories', cats:['accessories','pipe'],  sub:'pipe-accessories',   price:249, note:'Soft & velvety · handmade',   img:'/images/accessories/pipe-accessories.jpg',   tint:'#BFE3C9' },
];

export const MARQUEE_WORDS = ['100% Handmade','Customisation Available','Perfect for Gifting','कला स्पर्श','Home Decor Essentials','Diwali Ready'];

export const FAQS = [
  ['How do I place an order?', 'Add pieces to your basket and tap "Order on WhatsApp". Your order opens as a pre-filled chat with us, and we\'ll confirm availability, delivery and payment details there.'],
  ['Can I customise colours or designs?', 'Yes! Colours, sizes, names in Devanagari, matching sets for weddings and events — send your idea or a reference photo on WhatsApp and we\'ll make it happen.'],
  ['Do you deliver to my city?', "Message us your pincode on WhatsApp and we'll confirm delivery options and charges for your area."],
  ['How long does a handmade order take?', "It depends on the piece and how busy the festive season is — we'll share an exact timeline when you order. Planning for Diwali? Order early!"],
  ['How do I care for my pieces?', 'Dust pipe-cleaner and woollen pieces gently with a soft brush. Wipe Lippan art with a dry cloth and keep it away from water. Store rangolis flat or loosely rolled in a dry place.'],
  ['Are the tealight holders safe to use?', 'Tealights sit inside a metal cup. Still, please never leave a lit candle unattended and keep it away from curtains, children and pets.'],
];

export const fmt = (n) => '₹' + n.toLocaleString('en-IN');
export const byId = (id) => PRODUCTS.find((p) => p.id === id);