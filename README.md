# Zufi's Café Lounge: Digital Menu (concept prototype)

A mobile-first React menu built for Zufi's Café Lounge, Kfarhata, Zgharta.

**Live demo:** https://akkary123.github.io/Zufismenu/

> All products, photos, ingredients and prices are **samples** until the café confirms its real inventory.

## Run it

```
npm install
npm run dev
```

Open the "Network" address Vite prints (e.g. `http://192.168.x.x:5173`) on any phone on the same Wi-Fi.
The **QR** button in the header shows a code for that address.

Build a static site (deploy the `dist/` folder anywhere: Netlify, Vercel, GitHub Pages):

```
npm run build
```

## Editing content

| What | Where |
|---|---|
| Café details, hours, phone, Instagram, maps, currency | `src/data/site.js` |
| Categories, products, prices, fun facts, options, fridge shelves | `src/data/menu.js` |
| Coffee 101, origins, matcha facts, quick facts | `src/data/discover.js` |
| Colours, fonts, spacing | top of `src/styles.css` |

- `price: null` shows "Price TBC". Set `price: 3.5` to show `$3.5`.
- `available: false` hides a product.
- `fridge: 'cakes' | 'pastries' | 'bottles' | 'snacks'` also places it in *Fresh From Our Fridge*.
- `featured: true` adds it to *House favourites*.
- Replace Unsplash photos with the café's own: put files in `public/photos/` and use `image: './photos/latte.jpg'`.
