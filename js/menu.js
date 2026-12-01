/* ================================================================
   MENU — same items/prices as the in-store menu (v3).
   Each item: [name, description, price, second price (or 0), badge]
   price2 = second price (two slabs). tag = small badge.
================================================================ */
const MENU = [
  { id: 'small', name: 'Small Plates', items: [
    ['Peri Peri Fries', 'Golden fries tossed in peri-peri seasoning, with our signature dip', 179],
    ['Garlic Herb Bread', 'Toasted bread with garlic-cheese butter and fragrant herbs', 199],
    ['Crispy Potato Rösti', 'Golden, crisp potato rösti with our signature dip', 229],
    ['MiHo Special Pesto Bread', 'Focaccia with basil pesto, mozzarella, jalapeños and parmesan', 289, 0, 'Signature'],
    ['Herb-Crusted Paneer Bites', 'Tender paneer in a crisp herb crumb, with our signature dip', 289],
  ]},
  { id: 'slabs', name: 'MiHo Slabs', sub: 'Open-style sandwiches', note: 'Sourdough or focaccia · one slab / two slabs', items: [
    ['The Daily', 'Avocado, butter and sesame', 219, 349],
    ['Ruby Hummus Toast', 'Beetroot hummus, crispy chickpeas, feta, pumpkin seeds and fresh mint', 239, 399],
    ['Creamy Mushroom Toast', 'Garlic mushrooms, cream cheese, garlic butter and fresh herbs', 239, 399],
    ['Aussie Smashed Avo', 'Smashed avocado, fresh tomato, feta and pickled red onion', 249, 429],
  ]},
  { id: 'paninis', name: 'Paninis', sub: 'Focaccia · pressed & grilled', items: [
    ['Mushroom Melt', 'Sautéed mushrooms, mozzarella, cheddar, onion, garlic, thyme and garlic toum', 339],
    ['Tangy Cheese Paneer', 'Paneer, cheddar, red bell pepper, onion, jalapeños and spicy tikka sauce', 349],
    ['Pesto Mozzarella', 'Mozzarella, basil pesto, sun-dried tomato, roasted bell pepper and basil', 389],
    ['Tofu Katsu', 'Crispy panko tofu, shredded cabbage and Japanese katsu sauce', 389],
  ]},
  { id: 'meals', name: 'Healthy Signature Meals', sub: 'Fresh, wholesome & vegetarian', build: true },
  { id: 'hot', name: 'Hot Classics', items: [
    ['MiHo Tea', 'A comforting cup of tea', 60],
    ['Espresso', 'A rich, concentrated shot of espresso', 129],
    ['Long Black', 'Espresso over hot water — smooth and bold', 169],
    ['Cortado', 'Espresso balanced with a little steamed milk', 179],
    ['Cappuccino', 'Espresso, steamed milk and a smooth layer of foam', 219],
    ['Flat White', 'Espresso with silky steamed milk', 219],
    ['Café Latte', 'Espresso blended with silky steamed milk', 229],
    ['Mocha', 'Espresso and chocolate with steamed milk', 249],
  ]},
  { id: 'choc', name: 'Hot Chocolates', items: [
    ['THICCC', 'A rich, extra-thick hot chocolate made with real dark chocolate', 239, 0, 'Must try'],
    ['Nutella', 'Hot chocolate blended with Nutella', 269],
  ]},
  { id: 'cold', name: 'Cold Icons', items: [
    ['Iced Americano', 'Espresso over chilled water and ice', 169],
    ['Iced Flat White', 'Espresso with chilled milk over ice', 219],
    ['Iced Latte', 'Espresso, chilled milk and ice', 229],
    ['Iced Mocha', 'Espresso and chocolate with chilled milk', 249],
  ]},
  { id: 'matcha', name: 'Matchas', sub: 'Whisked fresh', items: [
    ['Classic Matcha Latte', 'Japanese matcha blended with milk', 279],
    ['Strawberry Matcha', 'Matcha with strawberry and milk', 299],
    ['Mango Velvet Matcha', 'Matcha with mango and milk', 299],
    ['Matcha Mocha', 'Whisked matcha with chocolate and chilled milk', 299],
  ]},
  { id: 'signature', name: 'MiHo Signatures', items: [
    ['MiHo Biscoff Iced Latte', 'Iced latte with the warm caramel flavour of Biscoff', 249],
    ['MiHo Melbourne Iced Cloud', 'Melbourne-style iced coffee finished with a soft creamy cloud', 269, 0, 'Signature'],
    ['MiHo Biscoff Matcha Latte', 'Whisked matcha with Biscoff, chilled milk and a Biscoff cream crumble', 299],
    ['MiHo Matcha Ice Cloud', 'Whisked matcha with chilled milk, finished with a soft, creamy cloud', 319],
  ]},
  { id: 'sweet', name: 'Sweet Tooth', items: [
    ['Chocolate Brownie', 'Rich brownie with chocolate sauce and shavings', 179],
    ['Classic Butter Croissant', 'Flaky croissant with rich buttery layers', 189],
    ['Nutella Banana Waffle', 'Freshly made waffle topped with Nutella and banana', 199],
    ['Chocolate Waffle Sundae', 'Warm waffle with vanilla ice cream and chocolate sauce', 229],
    ['Biscoff Nutella Croissant', 'Buttery croissant filled with Nutella and Biscoff, topped with crushed biscuit', 299],
  ]},
];
const MEALS = {
  flavours: [
    ['Mexican Fiesta', 'Guacamole, black beans, corn salsa, jalapeño, feta, sweet potato · chipotle-lime / chimichurri'],
    ['Italian Garden', 'Cannellini beans, roasted broccoli & peppers, caponata, mozzarella, olives · pesto / garlic toum'],
    ['Indian Harvest', 'Masala hummus, sweet potato, pickled onion, sprouts, chickpeas, papad · tikka / mint chutney'],
    ['Peri Peri Fire', 'Tomato hummus, tzatziki, cucumber relish, fire-roasted broccoli, beetroot feta · peri-peri / toum'],
  ],
  bases: [['Wrap', 'Whole-wheat wrap', 349], ['Salad', 'Fresh lettuce base', 379], ['Bowl', 'Quinoa · pasta · brown rice · rice', 399]],
  proteins: [['Grilled tofu', 'vegan'], ['Lentil falafel', 'vegan'], ['Spicy paneer', 'vegetarian'], ['Herb paneer', 'vegetarian']],
  addons: [['Extra dressing', 40], ['Extra toppings', 50], ['Feta / mozzarella', 60], ['Avocado', 70], ['Extra protein', 100]],
};
