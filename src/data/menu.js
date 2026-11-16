// Edit this file to update menu categories, items, and portion choices.
// Prices are intentionally not included or displayed on the website.
//
// diet:    'veg' | 'nonveg' | 'egg' | 'mixed'  (mixed = veg & non-veg choices)
// options: choices the guest picks when adding to their order (optional)
// detail:  short label shown when there are no options (optional)

export const menuCategories = [
  {
    id: 'chinese',
    label: 'Chinese & Momos',
    hindi: 'मोमो',
    icon: 'soup',
    items: [
      { name: 'Veg Momos', diet: 'veg', options: ['Half · 5 pcs', 'Full · 10 pcs'], note: 'Steamed favourites' },
      { name: 'Paneer Momos', diet: 'veg', options: ['Half · 5 pcs', 'Full · 10 pcs'], note: 'A creamy, savoury bite' },
      { name: 'Chicken Momos', diet: 'nonveg', options: ['Half · 5 pcs', 'Full · 10 pcs'], note: 'Juicy and comforting' },
      { name: 'Veg Chowmein', diet: 'veg', detail: 'Vegetarian', note: 'Wok-tossed noodles' },
      { name: 'Chicken Chowmein', diet: 'nonveg', detail: 'Chicken', note: 'A hearty classic' },
      { name: 'Veg Spring Roll', diet: 'veg', options: ['Single', 'Full'], note: 'Crispy golden rolls' },
      { name: 'Chicken Spring Roll', diet: 'nonveg', options: ['Single', 'Full'], note: 'Crispy chicken filling' },
      { name: 'Chilli Chicken', diet: 'nonveg', detail: 'Chicken special', note: 'A lively, flavourful favourite' },
      { name: 'Cheese Chilli', diet: 'veg', detail: 'Vegetarian', note: 'Rich, cheesy and satisfying' },
      { name: 'Burger', diet: 'mixed', options: ['Veg', 'Chowmein', 'Chicken'], note: 'Choose your favourite filling' },
      { name: 'Fried Rice', diet: 'mixed', options: ['Veg', 'Chicken'], note: 'A comforting rice classic' },
    ],
  },
  {
    id: 'chicken',
    label: 'Chicken Special',
    hindi: 'चिकन',
    icon: 'drumstick',
    items: [
      { name: 'Rara Chicken', diet: 'nonveg', options: ['Half', 'Full'], note: 'A rich, hearty curry' },
      { name: 'Kadai Chicken', diet: 'nonveg', options: ['Half', 'Full'], note: 'Aromatic kadai spices' },
      { name: 'Tawa Chicken', diet: 'nonveg', options: ['Half', 'Full'], note: 'Made on the tawa' },
      { name: 'Butter Chicken', diet: 'nonveg', options: ['Half', 'Full'], note: 'A much-loved creamy classic' },
      { name: 'KFC Style Fried Chicken', diet: 'nonveg', options: ['Half', 'Full'], note: 'Crispy outside, tender inside' },
    ],
  },
  {
    id: 'egg',
    label: 'Egg Special',
    hindi: 'अंडा',
    icon: 'egg',
    items: [
      { name: 'Egg Bhurji', diet: 'egg', detail: 'Freshly prepared', note: 'A homestyle favourite' },
      { name: 'Plain Omelette', diet: 'egg', detail: 'Freshly prepared', note: 'Simple and satisfying' },
      { name: 'Masala Omelette', diet: 'egg', detail: 'Freshly prepared', note: 'A little extra flavour' },
      { name: 'Bread Omelette', diet: 'egg', detail: 'Freshly prepared', note: 'A filling classic' },
      { name: 'Egg Roll', diet: 'egg', detail: 'Freshly prepared', note: 'Easy, delicious comfort food' },
    ],
  },
  {
    id: 'breads',
    label: 'Indian Breads',
    hindi: 'रोटी',
    icon: 'wheat',
    items: [
      { name: 'Tawa Roti', diet: 'veg', detail: 'Indian bread', note: 'Made to go with your meal' },
      { name: 'Butter Roti', diet: 'veg', detail: 'Indian bread', note: 'A buttery classic' },
    ],
  },
  {
    id: 'beverages',
    label: 'Beverages',
    hindi: 'चाय',
    icon: 'coffee',
    items: [
      { name: 'Milk Tea', diet: 'veg', detail: 'Hot beverage', note: 'A warm cup, any time' },
      { name: 'Hot Coffee', diet: 'veg', detail: 'Hot beverage', note: 'A comforting pick-me-up' },
      { name: 'Cold Coffee', diet: 'veg', detail: 'Chilled beverage', note: 'Cool and creamy' },
      { name: 'Mango Shake', diet: 'veg', detail: 'Refreshing shake', note: 'A fruity favourite' },
      { name: 'Oreo Shake', diet: 'veg', detail: 'Refreshing shake', note: 'Creamy and indulgent' },
      { name: 'Banana Shake', diet: 'veg', detail: 'Refreshing shake', note: 'Smooth and satisfying' },
    ],
  },
]

export const comingSoon = ['Tandoori Chicken', 'Tandoori Roti']

// "Let the hills choose" — moods and the dishes each one can land on.
export const moods = [
  { id: 'cold', label: 'Cold pahadi evening', icon: 'snowflake', picks: ['Milk Tea', 'Chicken Momos', 'Veg Momos', 'Butter Chicken', 'Rara Chicken', 'Hot Coffee'] },
  { id: 'quick', label: 'Quick roadside bite', icon: 'flame', picks: ['Veg Spring Roll', 'Egg Roll', 'Burger', 'Bread Omelette', 'Chicken Spring Roll', 'Paneer Momos'] },
  { id: 'family', label: 'Family feast', icon: 'heart', picks: ['Kadai Chicken', 'Butter Chicken', 'Fried Rice', 'Chilli Chicken', 'Cheese Chilli', 'Tawa Chicken'] },
  { id: 'chill', label: 'Something chilled', icon: 'cup', picks: ['Cold Coffee', 'Mango Shake', 'Oreo Shake', 'Banana Shake'] },
  { id: 'veg', label: 'Pure veg, please', icon: 'leaf', picks: ['Paneer Momos', 'Cheese Chilli', 'Veg Chowmein', 'Veg Momos', 'Veg Spring Roll'] },
]

export const allItems = menuCategories.flatMap(c => c.items.map(i => ({ ...i, category: c.id, categoryLabel: c.label })))
export const findItem = name => allItems.find(i => i.name === name)
