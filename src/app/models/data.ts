import { Product } from './product';

export const products: Product[] = [

  new Product(
    1,
    'Classic Burger',
    'Delicious burger with fresh vegetables',
    45,
    '/burger.png',
    'Beef, lettuce, tomato, cheese and bun',
    'Burger House',
    650,
    20
  ),

  new Product(
    2,
    'Margherita Pizza',
    'Classic Italian pizza',
    55,
    '/pizza.png',
    'Tomato sauce, mozzarella and basil',
    'Pizza House',
    800,
    25
  ),

  new Product(
    3,
    'Alfredo Pasta',
    'Creamy Alfredo pasta',
    48,
    '/pasta.png',
    'Pasta, cream, garlic and parmesan',
    'Pasta House',
    720,
    20
  ),

  new Product(
    4,
    'Caesar Salad',
    'Fresh and delicious Caesar salad',
    39,
    '/salad.png',
    'Lettuce, parmesan, croutons and dressing',
    'Green Kitchen',
    350,
    10
  ),

  new Product(
    5,
    'Crispy Fries',
    'Golden and crispy French fries',
    22,
    '/fries.png',
    'Potatoes, oil and salt',
    'Burger House',
    320,
    15
  )

];