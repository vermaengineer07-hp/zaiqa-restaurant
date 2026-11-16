// Update contact details and social links here when needed.
export const siteConfig = {
  // Phone calls
  phoneDisplay: '+91 78765 97776',
  phoneLink: '+917876597776',
  // WhatsApp chats & orders
  whatsappDisplay: '+91 98165 55950',
  whatsappNumber: '919816555950',
  address: 'Village Jol Roadside, Bilaspur, Himachal Pradesh, India',
  hours: 'Every day · 7:00 AM – 10:00 PM',
  // Used for the live "Open now / Closed" badge (24-hour clock, India time).
  openHour: 7,
  closeHour: 22,
  // Google can't find the restaurant by name yet, so this points at Jol village (on NH-205).
  // Replace with the exact place name once ZaiQa is listed on Google Maps.
  mapsQuery: 'Jol, Bilaspur, Himachal Pradesh',
  mapsZoom: 14,
  social: {
    instagram: 'https://www.instagram.com/thezaiqakitchenhp/',
    instagramHandle: '@thezaiqakitchenhp',
    facebook: 'https://www.facebook.com/share/1JB2UvayrK/',
  },
}

export const whatsappLink = (text = 'Ram Ram ji ZAIQA! I would like to know more about your menu.') =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.mapsQuery)}`
