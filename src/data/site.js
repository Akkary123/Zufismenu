/* ------------------------------------------------------------------
   SITE SETTINGS — edit café details here.
   Anything marked "TBC" is a placeholder to confirm with the owners.
------------------------------------------------------------------- */

export const site = {
  name: "Zufi's",
  subtitle: 'Café Lounge',
  tagline: 'Your cozy place to sip, chill & enjoy.',
  location: 'Kfarhata, Zgharta, Lebanon',
  instagram: 'zufiscafelounge',
  instagramUrl: 'https://www.instagram.com/zufiscafelounge/',
  // Opens Google Maps directions to the café (search by name + town).
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent("Zufi's Cafe Lounge, Kfarhata, Zgharta, Lebanon"),
  mapsEmbed:
    'https://maps.google.com/maps?q=' +
    encodeURIComponent('Kfarhata, Zgharta, Lebanon') +
    '&z=14&output=embed',
  phone: null, // e.g. '+961 70 000 000' — TBC
  hours: [
    { days: 'Monday – Friday', time: 'TBC' },
    { days: 'Saturday – Sunday', time: 'TBC' },
  ],
  currency: '$',
  // While prices are null, cards show a "Price TBC" placeholder.
  showConceptBanner: true,
}

// Unsplash helper — swap for the café's own photography later.
export const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const heroImage = img('1497515114629-f71d768fd07c', 1800)
export const loungeImage = img('1453614512568-c4024d13c247', 1200)
export const beansImage = img('1447933601403-0c6688de566e', 1200)
