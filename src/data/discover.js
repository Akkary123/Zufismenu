/* Educational content for the "Discover" section. Edit freely. */

// Layer ratios are approximate and for illustration (bottom → top).
export const coffeeGuide = [
  {
    id: 'espresso', name: 'Espresso', size: '30 ml',
    layers: [{ part: 'Espresso', h: 100, c: 'var(--espresso-shot)' }],
    note: 'Pure, concentrated coffee. The base of everything else.',
  },
  {
    id: 'macchiato', name: 'Macchiato', size: '40 ml',
    layers: [{ part: 'Espresso', h: 75, c: 'var(--espresso-shot)' }, { part: 'Foam', h: 25, c: 'var(--foam)' }],
    note: 'Espresso “marked” with a spoon of milk foam.',
  },
  {
    id: 'cortado', name: 'Cortado', size: '120 ml',
    layers: [{ part: 'Espresso', h: 50, c: 'var(--espresso-shot)' }, { part: 'Warm milk', h: 50, c: 'var(--milk)' }],
    note: 'Half espresso, half warm milk. Bold and balanced.',
  },
  {
    id: 'cappuccino', name: 'Cappuccino', size: '180 ml',
    layers: [{ part: 'Espresso', h: 33, c: 'var(--espresso-shot)' }, { part: 'Steamed milk', h: 33, c: 'var(--milk)' }, { part: 'Foam', h: 34, c: 'var(--foam)' }],
    note: 'Equal thirds. The thick foam cap is the signature.',
  },
  {
    id: 'flatwhite', name: 'Flat White', size: '160 ml',
    layers: [{ part: 'Double ristretto', h: 40, c: 'var(--espresso-shot)' }, { part: 'Steamed milk', h: 52, c: 'var(--milk)' }, { part: 'Microfoam', h: 8, c: 'var(--foam)' }],
    note: 'More coffee, less foam. Velvety and strong.',
  },
  {
    id: 'latte', name: 'Latte', size: '240 ml',
    layers: [{ part: 'Espresso', h: 18, c: 'var(--espresso-shot)' }, { part: 'Steamed milk', h: 70, c: 'var(--milk)' }, { part: 'Microfoam', h: 12, c: 'var(--foam)' }],
    note: 'Mostly milk. Soft, creamy and easy-going.',
  },
]

export const origins = [
  {
    id: 'ethiopia', region: 'Ethiopia', label: 'The birthplace',
    notes: 'Floral · Citrus · Berry',
    story: 'Legend tells of Kaldi, a goat herder who noticed his goats dancing after eating red coffee cherries. Ethiopia is where wild Arabica coffee first grew.',
  },
  {
    id: 'yemen', region: 'Yemen', label: 'The first cultivators',
    notes: 'Winey · Spiced · Dried fruit',
    story: 'By the 15th century, Sufi communities in Yemen brewed coffee to stay awake during night prayers. Coffee shipped through the port of Mocha to the world.',
  },
  {
    id: 'brazil', region: 'Brazil', label: 'The giant',
    notes: 'Chocolate · Nutty · Low acidity',
    story: 'Brazil has been the world’s largest coffee producer for over 150 years and grows roughly a third of all coffee on Earth.',
  },
  {
    id: 'colombia', region: 'Colombia', label: 'Mountain grown',
    notes: 'Caramel · Red apple · Balanced',
    story: 'Grown on steep Andean slopes, most Colombian coffee is still hand-picked, cherry by cherry, at peak ripeness.',
  },
  {
    id: 'indonesia', region: 'Indonesia', label: 'Island coffees',
    notes: 'Earthy · Herbal · Full body',
    story: 'Coffee from the island of Java was so famous that “java” became slang for coffee itself.',
  },
]

export const matchaFacts = [
  { q: 'Why is matcha so green?', a: 'The tea plants are shaded for weeks before harvest. Less sun means more chlorophyll and a vivid green colour.' },
  { q: 'How is it made?', a: 'Shaded leaves are steamed, dried, de-veined and slowly stone-ground. A traditional granite mill makes only about 30–40 g an hour.' },
  { q: 'Coffee vs matcha energy?', a: 'Matcha has less caffeine than espresso-based drinks, and L-theanine smooths it into a calm, steady focus.' },
  { q: 'Why whisk it?', a: 'Matcha doesn’t dissolve; it suspends. Whisking in a quick “W” motion creates a smooth, frothy drink without lumps.' },
]

export const quickFacts = [
  { icon: '🫘', title: 'It’s a seed', text: 'A coffee “bean” is actually the seed of a bright red fruit called a coffee cherry.' },
  { icon: '🌡️', title: 'Not too hot', text: 'Espresso is brewed around 90–96 °C. Boiling water would scorch the flavour.' },
  { icon: '⏱️', title: '25 seconds', text: 'A well-pulled espresso shot takes roughly 25–30 seconds to extract.' },
  { icon: '🌍', title: 'Two species', text: 'Arabica (sweet, aromatic) and Robusta (bold, more caffeine) make up nearly all coffee.' },
]
