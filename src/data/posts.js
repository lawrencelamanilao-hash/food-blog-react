const posts = [
  {
    id: 1,
    title: 'Citrus Glow Breakfast Bowl',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    category: 'Breakfast',
    author: 'Mina Rivera',
    date: 'June 10, 2026',
    description: 'A bright breakfast bowl layered with toasted granola, fruit, and creamy yogurt.',
    content: 'Start your morning with a bowl that balances freshness and comfort. Layer yogurt, berries, honey, toasted nuts, and a spoonful of granola for a sunlit breakfast that feels indulgent but wholesome. This recipe is designed for slow mornings and colorful kitchen tables.'
  },
  {
    id: 2,
    title: 'Herb Garden Lunch Wrap',
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=900&q=80',
    category: 'Lunch',
    author: 'Liam Chen',
    date: 'June 12, 2026',
    description: 'A crisp wrap with roasted vegetables, herbs, and a tangy spread.',
    content: 'Wraps can be both elegant and practical. This version uses roasted peppers, crunchy cucumbers, fresh herbs, and a whipped feta spread to make lunch feel elevated without taking extra time. It is ideal for office meals and picnic baskets alike.'
  },
  {
    id: 3,
    title: 'Weeknight Tomato Pasta',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80',
    category: 'Dinner',
    author: 'Nadia Brooks',
    date: 'June 15, 2026',
    description: 'A cozy pasta dish that turns pantry staples into a restaurant-worthy meal.',
    content: 'This pasta is a dependable weeknight favorite, rich with garlic, basil, and a silky tomato sauce. A little chili oil at the end brings depth, while parmesan finishes the dish with a savory glow. The result is comfort food with a polished finish.'
  },
  {
    id: 4,
    title: 'Golden Honey Tartlets',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
    category: 'Desserts',
    author: 'Sofia Patel',
    date: 'June 17, 2026',
    description: 'Mini tartlets with buttery crusts and glossy citrus honey filling.',
    content: 'These tartlets are made for gatherings and quiet afternoons alike. The filling is smooth and citrusy, while the crust stays crisp and delicate. Add edible flowers or candied peel for a final flourish that feels festive and refined.'
  },
  {
    id: 5,
    title: 'Roasted Chickpea Snack Box',
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=900&q=80',
    category: 'Snacks',
    author: 'Jules Carter',
    date: 'June 18, 2026',
    description: 'A crave-worthy snack box filled with spice, crunch, and color.',
    content: 'Snack boxes are perfect when you want something a little more intentional than a simple bite. Roast chickpeas until they are crisp, balance them with olives and fruit, and finish with a herb dip for an easy platter that looks as good as it tastes.'
  },
  {
    id: 6,
    title: 'Cucumber Mint Cooler',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
    category: 'Drinks',
    author: 'Olivia Grant',
    date: 'June 20, 2026',
    description: 'An icy refresher with cucumber, mint, lime, and sparkling water.',
    content: 'Nothing feels more elegant on a warm evening than a pitcher of sparkling cucumber mint cooler. It is simple to mix, fresh to sip, and easy to customize with basil or citrus slices. Keep it chilled and serve in tall glasses to create a restaurant-like experience at home.'
  },
  {
    id: 7,
    title: 'Maple Morning Oats',
    image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=900&q=80',
    category: 'Breakfast',
    author: 'Noah Scott',
    date: 'June 21, 2026',
    description: 'Velvety oats topped with maple syrup, bananas, and toasted seeds.',
    content: 'A bowl of oats becomes special when you layer flavor and texture thoughtfully. This version uses nut butter, sliced banana, seeds, and a generous drizzle of maple syrup for warmth and richness. It is the sort of breakfast that feels both practical and indulgent.'
  },
  {
    id: 8,
    title: 'Garden Picnic Sandwiches',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80',
    category: 'Lunch',
    author: 'Ella Moreno',
    date: 'June 24, 2026',
    description: 'Freshly made sandwiches packed with pickled vegetables and herby spreads.',
    content: 'Picnic sandwiches are all about freshness. Build them with layers of crisp greens, pickled vegetables, and a soft spread so every bite stays bright. Wrap them tightly and serve with fruit or mini pastries for a charming outdoor meal.'
  },
  {
    id: 9,
    title: 'Smoky Mushroom Risotto',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80',
    category: 'Dinner',
    author: 'Theo Alvarez',
    date: 'June 26, 2026',
    description: 'Creamy risotto with caramelized mushrooms and a touch of smoke.',
    content: 'Risotto is a celebration of patience and technique. With slowly added broth and a finish of butter and parmesan, this bowl becomes glossy and luxurious. The mushrooms add depth and texture, making it ideal for relaxed dinner parties.'
  },
  {
    id: 10,
    title: 'Lavender Berry Shortcake',
    image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=900&q=80',
    category: 'Desserts',
    author: 'Piper Hughes',
    date: 'June 27, 2026',
    description: 'Soft shortcakes layered with berries and a light lavender cream.',
    content: 'Shortcakes are simple but memorable, especially when they are filled with ripe berries and whipped cream. A hint of lavender turns them into something special for spring afternoons and impromptu brunches. Serve them with extra fruit and a dusting of sugar.'
  },
  {
    id: 11,
    title: 'Spiced Popcorn Trail Mix',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=900&q=80',
    category: 'Snacks',
    author: 'Ben Walker',
    date: 'June 29, 2026',
    description: 'A crunchy blend of popcorn, nuts, and spices made for movie nights.',
    content: 'This trail mix is a playful mix of sweetness, spice, and crunch. Popcorn becomes extraordinary when tossed with toasted nuts, a little smoked paprika, and a touch of maple. It is easy to pack and perfect for nibbling while reading or hosting guests.'
  },
  {
    id: 12,
    title: 'Rosemary Citrus Spritz',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=80',
    category: 'Drinks',
    author: 'Claire Bennett',
    date: 'July 1, 2026',
    description: 'A sparkling spritz with rosemary, citrus, and delicate herbal notes.',
    content: 'This spritz is bright and refreshing, with notes of rosemary and citrus that feel both modern and classic. It is a wonderful option for dinners, brunches, and summer evenings. Serve it over ice and garnish with a slice of orange for a polished finish.'
  }
]

export default posts
