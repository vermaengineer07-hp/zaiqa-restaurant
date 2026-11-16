// Edit this file to update menu categories, items and prices (₹).
//
// diet:    'veg' | 'nonveg' | 'egg' | 'mixed'  (mixed = veg & non-veg choices)
// options: portion / filling choices, each with its own price — e.g. Half / Full
// price:   used instead of `options` when a dish has a single price
// detail:  small label shown next to a single price (optional)

const halfFull = (half, full) => [{ label: 'Half', price: half }, { label: 'Full', price: full }]
const pieces = (one, two) => [{ label: '1 Pc', price: one }, { label: '2 Pcs', price: two }]

export const menuCategories = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    hindi: 'ब्रेकफास्ट',
    icon: 'sunrise',
    items: [
      { name: 'Aloo Paratha', diet: 'veg', price: 30, note: 'Stuffed with spiced potato' },
      { name: 'Aloo Pyaz Paratha', diet: 'veg', price: 40, note: 'Potato & onion, hot off the tawa' },
      { name: 'Paneer Paratha', diet: 'veg', price: 50, note: 'Stuffed with spiced paneer' },
      { name: 'Gobhi Paratha', diet: 'veg', price: 40, note: 'Stuffed with spiced cauliflower' },
      { name: 'Egg Paratha', diet: 'egg', price: 50, note: 'A filling egg paratha' },
    ],
  },
  {
    id: 'chinese',
    label: 'Chinese',
    hindi: 'चाइनीज',
    icon: 'soup',
    items: [
      { name: 'Veg Momos', diet: 'veg', options: halfFull(40, 70), note: 'Steamed favourites' },
      { name: 'Paneer Momos', diet: 'veg', options: halfFull(50, 90), note: 'A creamy, savoury bite' },
      { name: 'Chicken Momos', diet: 'nonveg', options: halfFull(70, 120), note: 'Juicy and comforting' },
      { name: 'Veg Chowmein', diet: 'veg', options: halfFull(50, 80), note: 'Wok-tossed noodles' },
      { name: 'Chicken Chowmein', diet: 'nonveg', options: halfFull(70, 120), note: 'A hearty classic' },
      { name: 'Veg Spring Roll', diet: 'veg', options: pieces(30, 60), note: 'Crispy golden rolls' },
      { name: 'Chicken Spring Roll', diet: 'nonveg', options: pieces(50, 80), note: 'Crispy chicken filling' },
      { name: 'Chilli Chicken', diet: 'nonveg', options: halfFull(200, 400), note: 'A lively, flavourful favourite' },
      { name: 'Cheese Chilli', diet: 'veg', options: halfFull(180, 300), note: 'Rich, cheesy and satisfying' },
      { name: 'Burger', diet: 'mixed', options: [{ label: 'Veg', price: 40 }, { label: 'Chowmein', price: 60 }, { label: 'Chicken', price: 70 }], note: 'Choose your favourite filling' },
      { name: 'Fried Rice', diet: 'mixed', options: [{ label: 'Veg', price: 89 }, { label: 'Chicken', price: 100 }], note: 'A comforting rice classic' },
      { name: 'Veg Manchurian', diet: 'veg', options: halfFull(80, 100), note: 'In a tangy Manchurian sauce' },
    ],
  },
  {
    id: 'chicken',
    label: 'Chicken Special',
    hindi: 'चिकन स्पेशल',
    icon: 'drumstick',
    items: [
      { name: 'Rara Chicken', diet: 'nonveg', options: halfFull(200, 350), note: 'A rich, hearty curry' },
      { name: 'Kadai Chicken', diet: 'nonveg', options: halfFull(250, 400), note: 'Aromatic kadai spices' },
      { name: 'Tawa Chicken', diet: 'nonveg', options: halfFull(250, 400), note: 'Made on the tawa' },
      { name: 'Butter Chicken', diet: 'nonveg', options: halfFull(300, 500), note: 'A much-loved creamy classic' },
      { name: 'KFC Style Fried Chicken', diet: 'nonveg', options: halfFull(250, 400), note: 'Crispy outside, tender inside' },
      { name: 'Chicken Pakora', diet: 'nonveg', options: halfFull(200, 400), note: 'Crispy, spiced fritters' },
    ],
  },
  {
    id: 'egg',
    label: 'Egg Special',
    hindi: 'अंडा स्पेशल',
    icon: 'egg',
    items: [
      { name: 'Egg Bhurji', diet: 'egg', price: 50, note: 'A homestyle favourite' },
      { name: 'Plain Omelette', diet: 'egg', price: 30, note: 'Simple and satisfying' },
      { name: 'Masala Omelette', diet: 'egg', price: 40, note: 'A little extra flavour' },
      { name: 'Bread Omelette', diet: 'egg', price: 50, note: 'A filling classic' },
      { name: 'Egg Roll', diet: 'egg', price: 50, note: 'Easy, delicious comfort food' },
    ],
  },
  {
    id: 'breads',
    label: 'Indian Breads',
    hindi: 'रोटी',
    icon: 'wheat',
    items: [
      { name: 'Tawa Roti', diet: 'veg', price: 10, note: 'Made to go with your meal' },
      { name: 'Butter Roti', diet: 'veg', price: 15, note: 'A buttery classic' },
      { name: 'Kulcha', diet: 'veg', price: 20, note: 'Soft and fluffy' },
    ],
  },
  {
    id: 'beverages',
    label: 'Beverages',
    hindi: 'पेय पदार्थ',
    icon: 'coffee',
    items: [
      { name: 'Milk Tea', diet: 'veg', price: 15, note: 'A warm cup, any time' },
      { name: 'Hot Coffee', diet: 'veg', price: 40, note: 'A comforting pick-me-up' },
      { name: 'Cold Coffee', diet: 'veg', price: 89, detail: '300 ml', note: 'Cool and creamy' },
      { name: 'Mango Shake', diet: 'veg', price: 89, note: 'A fruity favourite' },
      { name: 'Oreo Shake', diet: 'veg', price: 50, note: 'Creamy and indulgent' },
      { name: 'Banana Shake', diet: 'veg', price: 45, note: 'Smooth and satisfying' },
    ],
  },
]

export const comingSoon = ['Tandoori Chicken', 'Tandoori Roti']

// "Let the hills choose" — moods and the dishes each one can land on.
export const moods = [
  { id: 'breakfast', label: 'Pahadi breakfast', icon: 'sunrise', picks: ['Aloo Paratha', 'Aloo Pyaz Paratha', 'Paneer Paratha', 'Gobhi Paratha', 'Egg Paratha', 'Bread Omelette'] },
  { id: 'cold', label: 'Cold pahadi evening', icon: 'snowflake', picks: ['Milk Tea', 'Chicken Momos', 'Veg Momos', 'Butter Chicken', 'Rara Chicken', 'Hot Coffee', 'Chicken Pakora'] },
  { id: 'quick', label: 'Quick roadside bite', icon: 'flame', picks: ['Veg Spring Roll', 'Egg Roll', 'Burger', 'Bread Omelette', 'Chicken Spring Roll', 'Paneer Momos'] },
  { id: 'family', label: 'Family feast', icon: 'heart', picks: ['Kadai Chicken', 'Butter Chicken', 'Fried Rice', 'Chilli Chicken', 'Cheese Chilli', 'Tawa Chicken', 'Veg Manchurian'] },
  { id: 'chill', label: 'Something chilled', icon: 'cup', picks: ['Cold Coffee', 'Mango Shake', 'Oreo Shake', 'Banana Shake'] },
  { id: 'veg', label: 'Pure veg, please', icon: 'leaf', picks: ['Paneer Momos', 'Cheese Chilli', 'Veg Chowmein', 'Veg Momos', 'Veg Manchurian', 'Paneer Paratha'] },
]

export const allItems = menuCategories.flatMap(c => c.items.map(i => ({ ...i, category: c.id, categoryLabel: c.label })))
export const findItem = name => allItems.find(i => i.name === name)

// Price of a dish for a chosen option label (or its single price). null if unknown.
export function priceOf(itemOrName, option = '') {
  const item = typeof itemOrName === 'string' ? findItem(itemOrName) : itemOrName
  if (!item) return null
  if (item.options) return item.options.find(o => o.label === option)?.price ?? null
  return item.price ?? null
}

// The option a card starts on: the last (largest) choice.
export const defaultOption = item => (item.options ? item.options[item.options.length - 1].label : '')

export const formatPrice = n => `₹${n.toLocaleString('en-IN')}`
