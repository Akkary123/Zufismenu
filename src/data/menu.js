/* ==================================================================
   ZUFI'S MENU DATA
   ------------------------------------------------------------------
   ⚠  SAMPLE CONTENT. Every item below is an illustrative example for
   the concept demo, NOT confirmed Zufi's inventory. Names, photos,
   ingredients and prices are placeholders to be replaced once the
   café confirms its real offering.

   HOW TO EDIT
   • Add / remove / reorder a category  → edit `categories`.
   • Add a product                      → copy any object in `products`.
   • Set a price                        → price: 4.5  (null = "Price TBC")
   • Hide a product                     → available: false
   • Put a product in the fridge display→ fridge: 'cakes' | 'pastries' |
                                           'bottles' | 'snacks'
================================================================== */

import { img } from './site.js'

export const categories = [
  { id: 'hot', name: 'Hot Coffee', short: 'Hot', icon: '☕', blurb: 'Classic espresso drinks, pulled to order.' },
  { id: 'iced', name: 'Iced Coffee', short: 'Iced', icon: '🧊', blurb: 'Bold coffee, served cold and smooth.' },
  { id: 'specialty', name: 'Specialty Drinks', short: 'Specialty', icon: '✦', blurb: 'Signature-style creations to explore.' },
  { id: 'matcha', name: 'Matcha & Other Drinks', short: 'Matcha & Tea', icon: '🍵', blurb: 'Matcha, chai, tea and chocolate.' },
  { id: 'juices', name: 'Fresh Juices', short: 'Juices', icon: '🍊', blurb: 'Squeezed and blended, bright and fresh.' },
  { id: 'desserts', name: 'Desserts', short: 'Desserts', icon: '🍰', blurb: 'Something sweet to go with your cup.' },
  { id: 'snacks', name: 'Snacks & Fridge Selection', short: 'Snacks', icon: '🥐', blurb: 'Grab-and-go bites and chilled bottles.' },
]

export const fridgeShelves = [
  { id: 'cakes', name: 'Cakes & Desserts', note: 'Sliced daily' },
  { id: 'pastries', name: 'Pastries & Bakes', note: 'Best with coffee' },
  { id: 'bottles', name: 'Bottled Drinks', note: 'Ice cold' },
  { id: 'snacks', name: 'Savoury & Light', note: 'Ready to enjoy' },
]

/* Re-usable customization sets ------------------------------------ */
const SIZE = { label: 'Size', choices: ['Small', 'Regular', 'Large'] }
const MILK = { label: 'Milk', choices: ['Full cream', 'Skimmed', 'Oat', 'Almond'] }
const SHOT = { label: 'Extras', choices: ['Extra shot', 'Decaf', 'Vanilla syrup', 'Caramel syrup', 'Hazelnut syrup'], multi: true }
const SWEET = { label: 'Sweetness', choices: ['No sugar', 'Light', 'Regular'] }
const ICE = { label: 'Ice', choices: ['Light ice', 'Regular', 'Extra ice'] }

export const products = [
  /* ---------------------------- HOT COFFEE ---------------------- */
  {
    id: 'espresso', category: 'hot', name: 'Espresso', price: null,
    image: img('1510591509098-f4fdc6d0ff04'),
    description: 'A short, intense shot with a velvety crema: the heart of every coffee on this menu.',
    funFact: '“Espresso” comes from Italian for “pressed out”. The first espresso-style machine was patented in Turin in 1884.',
    ingredients: ['Espresso'], options: [{ label: 'Shot', choices: ['Single', 'Double'] }, SWEET],
    tags: ['Classic', 'Strong'], strength: 5,
  },
  {
    id: 'americano', category: 'hot', name: 'Americano', price: null,
    image: img('1551030173-122aabc4489c'),
    description: 'Espresso lengthened with hot water. Clean, smooth and easy to sip slowly.',
    funFact: 'A popular story says American soldiers in WWII Italy added water to espresso to make it taste like the coffee back home.',
    ingredients: ['Espresso', 'Hot water'], options: [SIZE, SWEET, SHOT],
    tags: ['Classic'], strength: 4,
  },
  {
    id: 'cappuccino', category: 'hot', name: 'Cappuccino', price: null,
    image: img('1572442388796-11668a67e53d'),
    description: 'Rich espresso, steamed milk and a delicate, airy layer of milk foam, perfectly balanced.',
    funFact: 'The cappuccino takes its name from the Capuchin friars, after the brown colour of their robes.',
    ingredients: ['Espresso', 'Steamed milk', 'Milk foam'], options: [SIZE, MILK, SHOT],
    tags: ['Classic', 'Popular'], strength: 3, featured: true,
  },
  {
    id: 'latte', category: 'hot', name: 'Caffè Latte', price: null,
    image: img('1561882468-9110e03e0f78'),
    description: 'Silky steamed milk poured over espresso with a thin finish of microfoam. Mellow and comforting.',
    funFact: 'Ask for a “latte” in Italy and you may simply get a glass of milk. “Caffè latte” means “milk coffee”.',
    ingredients: ['Espresso', 'Steamed milk', 'Microfoam'], options: [SIZE, MILK, SHOT],
    tags: ['Smooth'], strength: 2,
  },
  {
    id: 'flatwhite', category: 'hot', name: 'Flat White', price: null,
    image: img('1577968897966-3d4325b36b61'),
    description: 'A double ristretto with a thin, glossy layer of microfoam. Stronger than a latte, smoother than a cortado.',
    funFact: 'Australia and New Zealand both claim to have invented the flat white in the 1980s, and the debate is still going.',
    ingredients: ['Double ristretto', 'Microfoam milk'], options: [MILK, SHOT],
    tags: ['Barista pick'], strength: 4,
  },
  {
    id: 'cortado', category: 'hot', name: 'Cortado', price: null,
    image: img('1559496417-e7f25cb247f3'),
    description: 'Equal parts espresso and warm milk, served small in a glass. Bold, balanced, no fuss.',
    funFact: '“Cortado” comes from the Spanish “cortar”, to cut: the milk cuts the intensity of the espresso.',
    ingredients: ['Espresso', 'Warm milk'], options: [MILK, SWEET],
    tags: ['Small & bold'], strength: 4,
  },
  {
    id: 'mocha', category: 'hot', name: 'Caffè Mocha', price: null,
    image: img('1534778101976-62847782c213'),
    description: 'Espresso, dark chocolate and steamed milk. Halfway between a latte and a hot chocolate.',
    funFact: 'Named after the port of Mocha in Yemen, one of the world’s great coffee-trading hubs from the 15th century.',
    ingredients: ['Espresso', 'Chocolate sauce', 'Steamed milk'], options: [SIZE, MILK, { label: 'Topping', choices: ['Whipped cream', 'Cocoa dust', 'None'] }],
    tags: ['Chocolatey'], strength: 2,
  },
  {
    id: 'arabic', category: 'hot', name: 'Lebanese Coffee', price: null,
    image: img('1514432324607-a09d9b4aefdd'),
    description: 'Finely ground coffee simmered in a rakweh, traditionally scented with cardamom. Served short and strong.',
    funFact: 'Turkish coffee culture and tradition, the family Lebanese coffee belongs to, is on UNESCO’s Intangible Cultural Heritage list (2013).',
    ingredients: ['Fine-ground coffee', 'Cardamom (optional)', 'Water'], options: [{ label: 'Cardamom', choices: ['With', 'Without'] }, { label: 'Sugar', choices: ['Sada (none)', 'Wasat (medium)', 'Helo (sweet)'] }],
    tags: ['Local classic'], strength: 5,
  },

  /* ---------------------------- ICED COFFEE --------------------- */
  {
    id: 'iced-latte', category: 'iced', name: 'Iced Latte', price: null,
    image: img('1517701604599-bb29b565090c'),
    description: 'Espresso poured over cold milk and ice. Watch the layers swirl together.',
    funFact: 'Espresso is poured last so it “cascades” through the milk, which is why iced lattes look marbled.',
    ingredients: ['Espresso', 'Cold milk', 'Ice'], options: [SIZE, MILK, SHOT, ICE],
    tags: ['Popular'], strength: 2, featured: true,
  },
  {
    id: 'iced-americano', category: 'iced', name: 'Iced Americano', price: null,
    image: img('1461023058943-07fcbe16d735'),
    description: 'Espresso over chilled water and ice. Crisp, refreshing and pure coffee.',
    funFact: 'Pouring espresso over ice keeps more of its bright aromatics than cooling hot coffee slowly.',
    ingredients: ['Espresso', 'Cold water', 'Ice'], options: [SIZE, SWEET, ICE],
    tags: ['Refreshing'], strength: 4,
  },
  {
    id: 'cold-brew', category: 'iced', name: 'Cold Brew', price: null,
    image: img('1592663527359-cf6642f54cff'),
    description: 'Coffee steeped slowly in cold water for hours. Naturally sweet, low in bitterness, very smooth.',
    funFact: 'Cold brew steeps for 12–24 hours. Without heat, fewer bitter compounds are extracted, so it tastes softer.',
    ingredients: ['Slow-steeped coffee', 'Ice'], options: [{ label: 'Style', choices: ['Black', 'With milk', 'Sweet cream'] }, ICE],
    tags: ['Slow-made'], strength: 4,
  },
  {
    id: 'frappe', category: 'iced', name: 'Iced Mocha Frappé', price: null,
    image: img('1563805042-7684c019e1cb'),
    description: 'Coffee, chocolate and milk shaken or blended with ice into a creamy, chilled treat.',
    funFact: 'The frappé was born by accident in 1957 at a trade fair in Thessaloniki, Greece, when no hot water was available.',
    ingredients: ['Coffee', 'Chocolate', 'Milk', 'Ice'], options: [SIZE, MILK, { label: 'Topping', choices: ['Whipped cream', 'Chocolate drizzle', 'None'] }],
    tags: ['Sweet treat'], strength: 2,
  },

  /* ---------------------------- SPECIALTY ----------------------- */
  {
    id: 'spanish-latte', category: 'specialty', name: 'Spanish Latte', price: null,
    image: img('1485808191679-5f86510681a2'),
    description: 'Espresso softened with condensed milk for a rich, caramel-sweet, velvety cup. Hot or iced.',
    funFact: 'It’s a cousin of Spain’s café bombón from Valencia, where espresso is layered over sweetened condensed milk.',
    ingredients: ['Espresso', 'Condensed milk', 'Milk'], options: [{ label: 'Serve', choices: ['Hot', 'Iced'] }, SIZE, MILK],
    tags: ['Signature style', 'Sweet'], strength: 3, featured: true,
  },
  {
    id: 'pistachio-latte', category: 'specialty', name: 'Pistachio Latte', price: null,
    image: img('1509042239860-f550ce710b93'),
    description: 'Espresso and steamed milk with a nutty, gently sweet pistachio cream.',
    funFact: 'Pistachios have been eaten in the Middle East for thousands of years and were a favourite of ancient royal courts.',
    ingredients: ['Espresso', 'Pistachio sauce', 'Milk'], options: [{ label: 'Serve', choices: ['Hot', 'Iced'] }, SIZE, MILK],
    tags: ['Nutty'], strength: 2,
  },
  {
    id: 'cardamom-latte', category: 'specialty', name: 'Cardamom Rose Latte', price: null,
    image: img('1495474472287-4d71bcdd2085'),
    description: 'A fragrant latte with cardamom and a whisper of rose. Warm, floral, very Levantine.',
    funFact: 'Cardamom is called the “queen of spices” and is one of the world’s most expensive, after saffron and vanilla.',
    ingredients: ['Espresso', 'Cardamom', 'Rose water', 'Milk'], options: [SIZE, MILK, SWEET],
    tags: ['Aromatic'], strength: 2,
  },
  {
    id: 'caramel-macchiato', category: 'specialty', name: 'Caramel Macchiato', price: null,
    image: img('1578314675249-a6910f80cc4e'),
    description: 'Vanilla milk “marked” with espresso and finished with a caramel lattice.',
    funFact: '“Macchiato” means “stained” or “marked” in Italian: the espresso marks the milk.',
    ingredients: ['Vanilla', 'Milk', 'Espresso', 'Caramel'], options: [{ label: 'Serve', choices: ['Hot', 'Iced'] }, SIZE, MILK],
    tags: ['Sweet'], strength: 2,
  },

  /* ---------------------------- MATCHA & OTHER ------------------ */
  {
    id: 'matcha-latte', category: 'matcha', name: 'Matcha Latte', price: null,
    image: img('1515823064-d6e0c04616a7'),
    description: 'Stone-ground green tea whisked smooth and poured into steamed milk. Earthy, creamy, calm energy.',
    funFact: 'Matcha plants are shaded for 3–4 weeks before harvest, boosting chlorophyll and L-theanine, which gives a calm, focused lift.',
    ingredients: ['Matcha', 'Milk'], options: [{ label: 'Serve', choices: ['Hot', 'Iced'] }, MILK, SWEET],
    tags: ['Popular', 'Calm energy'], strength: 2, featured: true,
  },
  {
    id: 'iced-matcha', category: 'matcha', name: 'Iced Matcha', price: null,
    image: img('1536256263959-770b48d82b0a'),
    description: 'Bright green matcha over cold milk and ice. Clean and refreshing.',
    funFact: 'With matcha you drink the whole ground leaf, not an infusion, so you get more of the tea’s nutrients.',
    ingredients: ['Matcha', 'Cold milk', 'Ice'], options: [MILK, SWEET, { label: 'Flavour', choices: ['Classic', 'Vanilla', 'Strawberry'] }],
    tags: ['Refreshing'], strength: 1,
  },
  {
    id: 'hot-chocolate', category: 'matcha', name: 'Hot Chocolate', price: null,
    image: img('1542990253-0d0f5be5f0ed'),
    description: 'Thick, rich chocolate melted into steamed milk. A hug in a cup.',
    funFact: 'The Maya and Aztecs drank cacao as a bitter, spiced drink. Sugar and milk came centuries later in Europe.',
    ingredients: ['Chocolate', 'Milk'], options: [SIZE, MILK, { label: 'Topping', choices: ['Whipped cream', 'Marshmallows', 'None'] }],
    tags: ['Kids love it'], strength: 0,
  },
  {
    id: 'tea', category: 'matcha', name: 'Tea Selection', price: null,
    image: img('1571934811356-5cc061b6821f'),
    description: 'A rotating selection of black, green and herbal teas, brewed to order.',
    funFact: 'After water, tea is the most consumed drink in the world.',
    ingredients: ['Loose-leaf or bagged tea', 'Hot water'], options: [{ label: 'Type', choices: ['Black', 'Green', 'Chamomile', 'Mint'] }, { label: 'Add', choices: ['Lemon', 'Honey', 'Milk'], multi: true }],
    tags: ['Light'], strength: 0,
  },

  /* ---------------------------- JUICES -------------------------- */
  {
    id: 'orange', category: 'juices', name: 'Fresh Orange Juice', price: null,
    image: img('1600271886742-f049cd451bba'),
    description: 'Freshly squeezed oranges. Nothing added, nothing taken away.',
    funFact: 'The sweet orange isn’t a wild fruit: it’s an ancient hybrid of the pomelo and the mandarin.',
    ingredients: ['Fresh oranges'], options: [SIZE, { label: 'Ice', choices: ['No ice', 'With ice'] }],
    tags: ['Freshly squeezed'], strength: 0,
  },
  {
    id: 'lemon-mint', category: 'juices', name: 'Lemon Mint', price: null,
    image: img('1621263764928-df1444c5e859'),
    description: 'Fresh lemon blended with mint leaves and ice. The ultimate summer cooler.',
    funFact: 'Frozen lemon-mint drinks are a beloved summer classic across the Levant.',
    ingredients: ['Lemon', 'Fresh mint', 'Sugar syrup', 'Ice'], options: [SWEET, { label: 'Style', choices: ['Blended', 'On the rocks'] }],
    tags: ['Refreshing'], strength: 0, featured: true,
  },
  {
    id: 'berry-smoothie', category: 'juices', name: 'Berry Smoothie', price: null,
    image: img('1600718374662-0483d2b9da44'),
    description: 'Strawberries and mixed berries blended thick and fruity.',
    funFact: 'Botanically, strawberries aren’t berries, but bananas are! Each strawberry wears about 200 seeds on its outside.',
    ingredients: ['Strawberries', 'Mixed berries', 'Banana', 'Yogurt or milk'], options: [{ label: 'Base', choices: ['Milk', 'Yogurt', 'Juice'] }, SWEET],
    tags: ['Fruity'], strength: 0,
  },
  {
    id: 'mango', category: 'juices', name: 'Mango Juice', price: null,
    image: img('1546173159-315724a31696'),
    description: 'Ripe mango blended smooth: tropical, golden and naturally sweet.',
    funFact: 'Mango is the national fruit of India, Pakistan and the Philippines, and has been cultivated for over 4,000 years.',
    ingredients: ['Mango', 'Ice'], options: [SIZE, { label: 'Mix', choices: ['Pure', 'With orange', 'With milk'] }],
    tags: ['Tropical'], strength: 0,
  },

  /* ---------------------------- DESSERTS ------------------------ */
  {
    id: 'cheesecake', category: 'desserts', fridge: 'cakes', name: 'Blueberry Cheesecake', price: null,
    image: img('1533134242443-d4fd215305ad'),
    description: 'Creamy baked cheesecake on a buttery biscuit base, crowned with blueberry compote.',
    funFact: 'Ancient Greeks are said to have served cheesecake to athletes at the first Olympic Games in 776 BC.',
    ingredients: ['Cream cheese', 'Biscuit base', 'Blueberries'], allergens: ['Dairy', 'Gluten', 'Egg'],
    tags: ['Best seller'], featured: true,
  },
  {
    id: 'choc-cake', category: 'desserts', fridge: 'cakes', name: 'Chocolate Fudge Cake', price: null,
    image: img('1578985545062-69928b1d9587'),
    description: 'Layers of moist chocolate sponge and silky ganache. For true chocolate lovers.',
    funFact: 'Chocolate was only a drink for centuries. Solid eating chocolate was first made in 1847 in England.',
    ingredients: ['Cocoa', 'Chocolate ganache', 'Sponge'], allergens: ['Dairy', 'Gluten', 'Egg'],
    tags: ['Indulgent'],
  },
  {
    id: 'tiramisu', category: 'desserts', fridge: 'cakes', name: 'Tiramisu', price: null,
    image: img('1571877227200-a0d98ea607e9'),
    description: 'Espresso-soaked ladyfingers between clouds of mascarpone cream, dusted with cocoa.',
    funFact: '“Tiramisù” means “pick me up” in Italian, thanks to its espresso kick.',
    ingredients: ['Mascarpone', 'Espresso', 'Ladyfingers', 'Cocoa'], allergens: ['Dairy', 'Gluten', 'Egg'],
    tags: ['Coffee lover'],
  },
  {
    id: 'brownie', category: 'desserts', fridge: 'pastries', name: 'Fudgy Brownie', price: null,
    image: img('1606313564200-e75d5e30476c'),
    description: 'Dense, gooey and crackle-topped. Perfect next to an espresso.',
    funFact: 'The brownie is credited to the Palmer House Hotel in Chicago, created for the 1893 World’s Fair.',
    ingredients: ['Dark chocolate', 'Butter', 'Sugar'], allergens: ['Dairy', 'Gluten', 'Egg'],
    tags: ['Gooey'],
  },
  {
    id: 'macarons', category: 'desserts', fridge: 'cakes', name: 'Macarons', price: null,
    image: img('1569864358642-9d1684040f43'),
    description: 'Delicate almond shells with a soft, chewy centre and a rainbow of fillings.',
    funFact: 'The two-shell macaron sandwiched with filling became famous in early 20th-century Paris.',
    ingredients: ['Almond flour', 'Egg whites', 'Ganache or buttercream'], allergens: ['Nuts', 'Egg', 'Dairy'],
    tags: ['Gift-worthy'],
  },
  {
    id: 'cupcakes', category: 'desserts', fridge: 'cakes', name: 'Cupcakes', price: null,
    image: img('1612203985729-70726954388c'),
    description: 'Soft sponge cupcakes swirled with frosting. Flavours rotate.',
    funFact: 'The name may come from baking them in cups, or measuring ingredients by the cup.',
    ingredients: ['Sponge', 'Buttercream'], allergens: ['Dairy', 'Gluten', 'Egg'],
    tags: ['Fun'],
  },

  /* ---------------------------- SNACKS & FRIDGE ----------------- */
  {
    id: 'croissant', category: 'snacks', fridge: 'pastries', name: 'Butter Croissant', price: null,
    image: img('1555507036-ab1f4038808a'),
    description: 'Flaky, golden layers of laminated butter pastry. Plain, or warmed with a filling.',
    funFact: 'The croissant descends from the Austrian “kipferl” and became a French icon in the 1800s.',
    ingredients: ['Butter', 'Flour', 'Yeast'], allergens: ['Dairy', 'Gluten'],
    options: [{ label: 'Filling', choices: ['Plain', 'Chocolate', 'Cheese', 'Zaatar'] }, { label: 'Serve', choices: ['Warm', 'Room temperature'] }],
    tags: ['Morning'], featured: true,
  },
  {
    id: 'cookies', category: 'snacks', fridge: 'pastries', name: 'Chocolate Chip Cookies', price: null,
    image: img('1499636136210-6f4ee915583e'),
    description: 'Crisp edges, chewy middles and generous chocolate chunks.',
    funFact: 'The chocolate chip cookie was invented around 1938 by Ruth Wakefield at the Toll House Inn, Massachusetts.',
    ingredients: ['Butter', 'Brown sugar', 'Chocolate'], allergens: ['Dairy', 'Gluten', 'Egg'],
    tags: ['Classic'],
  },
  {
    id: 'sandwich', category: 'snacks', fridge: 'snacks', name: 'Toasted Sandwich', price: null,
    image: img('1528735602780-2552fd46c7af'),
    description: 'Golden toasted bread with a melty filling. Ask what’s in the fridge today.',
    funFact: 'Named after the 4th Earl of Sandwich, who supposedly ate meat between bread so he never left the card table.',
    ingredients: ['Toasted bread', 'Cheese', 'Seasonal fillings'], allergens: ['Gluten', 'Dairy'],
    tags: ['Savoury'],
  },
  {
    id: 'avo-toast', category: 'snacks', fridge: 'snacks', name: 'Avocado & Egg Toast', price: null,
    image: img('1525351484163-7529414344d8'),
    description: 'Smashed avocado on toast topped with a soft egg and a sprinkle of seasoning.',
    funFact: 'An avocado only starts to ripen once it’s picked, so farmers can “store” them on the tree for months.',
    ingredients: ['Sourdough', 'Avocado', 'Egg', 'Chili flakes'], allergens: ['Gluten', 'Egg'],
    tags: ['Brunch'],
  },
  {
    id: 'parfait', category: 'snacks', fridge: 'snacks', name: 'Yogurt Parfait Cup', price: null,
    image: img('1488477181946-6428a0291777'),
    description: 'Creamy yogurt layered with fresh strawberries and crunchy granola.',
    funFact: '“Parfait” is French for “perfect”.',
    ingredients: ['Yogurt', 'Granola', 'Strawberries', 'Honey'], allergens: ['Dairy', 'Gluten'],
    tags: ['Light'],
  },
  {
    id: 'bottled-juice', category: 'snacks', fridge: 'bottles', name: 'Cold-Pressed Bottles', price: null,
    image: img('1622597467836-f3285f2131b8'),
    description: 'A colourful line-up of chilled bottled juices: green, red and citrus.',
    funFact: 'Cold-pressing squeezes fruit with a hydraulic press instead of fast blades, so less heat and air touch the juice.',
    ingredients: ['Varies by bottle'],
    tags: ['Grab & go'],
  },
  {
    id: 'iced-tea', category: 'snacks', fridge: 'bottles', name: 'Iced Tea', price: null,
    image: img('1556679343-c7306c1976bc'),
    description: 'Chilled tea with lemon. Lightly sweet and endlessly refreshing.',
    funFact: 'Iced tea shot to fame during a heat wave at the 1904 St. Louis World’s Fair.',
    ingredients: ['Black tea', 'Lemon', 'Ice'],
    tags: ['Refreshing'],
  },
  {
    id: 'water', category: 'snacks', fridge: 'bottles', name: 'Still & Sparkling Water', price: null,
    image: img('1523362628745-0c100150b504'),
    description: 'Still or sparkling, always cold.',
    funFact: 'Joseph Priestley invented carbonated water in 1767 by hanging water over a beer vat at a brewery.',
    ingredients: ['Water'], options: [{ label: 'Type', choices: ['Still', 'Sparkling'] }],
    tags: ['Essentials'],
  },
]

export const visibleProducts = products.filter((p) => p.available !== false)
export const byCategory = (id) => visibleProducts.filter((p) => p.category === id)
export const byShelf = (id) => visibleProducts.filter((p) => p.fridge === id)
export const featured = visibleProducts.filter((p) => p.featured)
