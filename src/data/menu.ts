export type Tag = 'Popular' | 'Decaf' | 'Seasonal' | 'Vegan';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  tags?: Tag[];
}

export interface MenuCategory {
  id: string;
  label: string;
  note?: string;
  items: MenuItem[];
}

export const currency = '$';

export const formatPrice = (value: number) =>
  `${currency}${value.toFixed(2)}`;

export const menu: MenuCategory[] = [
  {
    id: 'coffee',
    label: 'Coffee',
    note: 'House espresso: washed Colombia and natural Ethiopia. Oat or almond milk at no extra charge.',
    items: [
      { id: 'espresso', name: 'Espresso', description: 'Double ristretto, dark chocolate and stone fruit.', price: 3.75, tags: ['Popular'] },
      { id: 'cortado', name: 'Cortado', description: 'Equal parts espresso and silky steamed milk.', price: 4.50 },
      { id: 'flat-white', name: 'Flat White', description: 'Double shot, thin velvet microfoam.', price: 5.25, tags: ['Popular'] },
      { id: 'cappuccino', name: 'Cappuccino', description: 'Classic foam, a dusting of cacao on request.', price: 5.00 },
      { id: 'filter', name: 'Filter of the Week', description: 'Single-origin V60, ask what is brewing.', price: 4.75, tags: ['Seasonal'] },
      { id: 'iced-americano', name: 'Iced Americano', description: 'Double shot over cold water and clear ice.', price: 4.50 },
      { id: 'decaf-flat', name: 'Swiss Water Decaf', description: 'Any espresso drink, sugar-cane decaf from Huila.', price: 5.25, tags: ['Decaf'] },
    ],
  },
  {
    id: 'signature',
    label: 'Lattes and tea',
    note: 'Our own lattes, plus loose-leaf teas from Maison Lucas, steeped to order.',
    items: [
      { id: 'honey-latte', name: 'Lavender Honey Latte', description: 'Provence honey, a whisper of lavender, double shot.', price: 6.50, tags: ['Popular'] },
      { id: 'brown-butter', name: 'Brown Butter Iced Latte', description: 'Toasted butter syrup, sea salt, cold milk over ice.', price: 6.75, tags: ['Seasonal'] },
      { id: 'tonic', name: 'Espresso Tonic', description: 'Bitter orange tonic, rosemary, a floated shot.', price: 6.25 },
      { id: 'chai', name: 'Masala Chai', description: 'Spiced black tea simmered with milk and jaggery.', price: 5.75 },
      { id: 'matcha', name: 'Ceremonial Matcha', description: 'Uji matcha whisked to order, hot or over ice.', price: 6.50, tags: ['Popular'] },
      { id: 'hibiscus', name: 'Hibiscus and Blood Orange', description: 'Cold-steeped hibiscus, citrus, mint. Caffeine-free.', price: 5.50, tags: ['Decaf', 'Vegan'] },
      { id: 'chocolat', name: 'Chocolat Chaud', description: '70% Valrhona, whole milk, almost too thick.', price: 5.75, tags: ['Decaf'] },
    ],
  },
  {
    id: 'bakery',
    label: 'Bakery',
    note: 'Viennoiserie baked in-house from 6 AM. All-day plates served until 4:00 PM.',
    items: [
      { id: 'croissant', name: 'Butter Croissant', description: 'AOP Charentes butter, three-day lamination.', price: 4.50, tags: ['Popular'] },
      { id: 'pain-choc', name: 'Pain au Chocolat', description: 'Two batons of dark chocolate.', price: 5.00 },
      { id: 'canele', name: 'Canelé', description: 'Caramelised crust, rum-vanilla custard heart.', price: 4.50 },
      { id: 'tartine', name: 'Ricotta and Fig Tartine', description: 'Sourdough, whipped ricotta, roasted fig, thyme honey.', price: 14.00, tags: ['Seasonal'] },
      { id: 'croque', name: 'Croque Madame', description: 'Jambon blanc, Comté, béchamel, a sunny egg.', price: 18.00, tags: ['Popular'] },
      { id: 'shakshuka', name: 'Green Shakshuka', description: 'Leeks, chard, baked eggs, labneh, grilled bread.', price: 17.00 },
      { id: 'salad', name: 'Market Salad', description: 'Bitter leaves, pear, walnuts, Fourme d’Ambert.', price: 16.00, tags: ['Seasonal'] },
    ],
  },
  {
    id: 'evening',
    label: 'Dinner from 6:30 PM',
    note: 'Tuesday to Saturday. Natural and low-intervention wines by the glass.',
    items: [
      { id: 'radishes', name: 'Radishes and Cultured Butter', description: 'Fleur de sel, warm baguette.', price: 11.00 },
      { id: 'tartare', name: 'Beef Tartare', description: 'Hand-cut, capers, cornichon, egg yolk, frites.', price: 28.00, tags: ['Popular'] },
      { id: 'trout', name: 'Trout Meunière', description: 'Brown butter, lemon, capers, new potatoes.', price: 32.00 },
      { id: 'risotto', name: 'Squash and Sage Risotto', description: 'Roasted delica squash, aged parmesan, crisp sage.', price: 24.00, tags: ['Seasonal'] },
      { id: 'red-glass', name: 'Gamay, Beaujolais', description: 'Glass. Bright cherry, peppery finish.', price: 15.00 },
      { id: 'orange-glass', name: 'Skin-contact Muscat', description: 'Glass. Apricot, tea, gentle grip.', price: 16.00, tags: ['Seasonal'] },
      { id: 'mousse', name: 'Chocolate Mousse', description: 'Served from the bowl at the table, olive oil, salt.', price: 12.00, tags: ['Popular'] },
    ],
  },
];

export const allItems = menu.flatMap((c) => c.items);
