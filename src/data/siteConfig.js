// Update contact details and social links here when needed.
export const siteConfig = {
  phoneDisplay: '+91 78765 97776',
  phoneLink: '+917876597776',
  whatsappNumber: '917876597776',
  address: 'Village Jol Roadside, Bilaspur, Himachal Pradesh, India',
  hours: 'Every day · 7:00 AM – 10:00 PM',
  // Used for the live "Open now / Closed" badge (24-hour clock, India time).
  openHour: 7,
  closeHour: 22,
  mapsQuery: 'ZAIQA Restaurant, Village Jol, Bilaspur, Himachal Pradesh, India',
  social: {
    instagram: '',
    facebook: '',
  },
}

export const whatsappLink = (text = 'Ram Ram ji ZAIQA! I would like to know more about your menu.') =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.mapsQuery)}`
