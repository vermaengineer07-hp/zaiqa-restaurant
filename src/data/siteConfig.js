// Update contact details and social links here when needed.
export const siteConfig = {
  // Phone calls
  phoneDisplay: '+91 78765 97776',
  phoneLink: '+917876597776',
  // WhatsApp chats & orders
  whatsappDisplay: '+91 98165 55950',
  whatsappNumber: '919816555950',
  address: 'Village Jol Roadside, Bilaspur, Himachal Pradesh, India',
  hours: 'Every day · 7:00 AM – 8:00 PM',
  // Used for the live "Open now / Closed" badge (24-hour clock, India time).
  openHour: 7,
  closeHour: 20,
  // Exact ZAIQA pin on Google Maps (from https://maps.app.goo.gl/1gKHmNCSkCfXRW5K7).
  location: { lat: 31.4147213, lng: 76.5370934 },
  mapsShareLink: 'https://maps.app.goo.gl/1gKHmNCSkCfXRW5K7',
  mapsZoom: 15,
  // Home delivery rules (all amounts in ₹, distances in km by road).
  delivery: {
    freeMinOrder: 799,   // orders of ₹799+ ...
    freeRadiusKm: 8,     // ... are delivered free within 8 km
    baseFee: 90,         // otherwise ₹90 ...
    baseRadiusKm: 10,    // ... within 10 km
    perKmBeyond: 15,     // beyond 10 km: + ₹15 for every extra km
    maxRadiusKm: 25,     // we don't deliver further than this
    // Straight-line distance × this ≈ road distance on hill roads (estimate only).
    roadFactor: 1.35,
  },
  // Google review form for ZAIQA (used by the review section above the footer).
  googleReviewLink: 'https://g.page/r/CUWkojMauqshEBM/review',
  social: {
    instagram: 'https://www.instagram.com/thezaiqakitchenhp/',
    instagramHandle: '@thezaiqakitchenhp',
    facebook: 'https://www.facebook.com/share/1JB2UvayrK/',
  },
}

export const whatsappLink = (text = 'Ram Ram ji ZAIQA! I would like to know more about your menu.') =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`

export const mapsUrl = siteConfig.mapsShareLink
export const mapsEmbedUrl = `https://www.google.com/maps?q=${siteConfig.location.lat},${siteConfig.location.lng}&z=${siteConfig.mapsZoom}&output=embed`
export const pinLink = ({ lat, lng }) => `https://maps.google.com/?q=${lat.toFixed(6)},${lng.toFixed(6)}`

// Approximate road distance (km) from the restaurant to a point.
export const distanceKm = ({ lat, lng }) => {
  const { lat: lat0, lng: lng0 } = siteConfig.location
  const rad = d => (d * Math.PI) / 180
  const a = Math.sin(rad(lat - lat0) / 2) ** 2 + Math.cos(rad(lat0)) * Math.cos(rad(lat)) * Math.sin(rad(lng - lng0) / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(a)) * siteConfig.delivery.roadFactor
}

// Delivery charge for an order total and distance. Returns null when out of range.
export const deliveryFee = (total, km) => {
  const d = siteConfig.delivery
  if (km > d.maxRadiusKm) return null
  if (total >= d.freeMinOrder && km <= d.freeRadiusKm) return 0
  if (km <= d.baseRadiusKm) return d.baseFee
  return d.baseFee + Math.ceil(km - d.baseRadiusKm) * d.perKmBeyond
}
