import { Product } from './product';
import { User } from './user';

export const products: Product[] = [

  new Product(
    1,
    'Classic Burger',
    'Beef burger with fresh vegetables',
    45,
    '/burger.png',
    'Burgers',
    'Burger House',
    'Beef, lettuce, tomato, onion, cheese',
    650,
    20
  ),

  new Product(
    2,
    'Margherita Pizza',
    'Pizza with mozzarella and tomato sauce',
    55,
    '/pizza.png',
    'Italian',
    'Pizza House',
    'Mozzarella, tomato sauce, basil',
    800,
    25
  ),

  new Product(
    3,
    'Alfredo Pasta',
    'Creamy pasta with parmesan cheese',
    48,
    '/pasta.png',
    'Italian',
    'Italian Kitchen',
    'Pasta, cream, parmesan cheese, garlic',
    720,
    20
  ),

  new Product(
    4,
    'Caesar Salad',
    'Fresh salad with chicken and dressing',
    39,
    '/salad.png',
    'Salads',
    'Fresh Kitchen',
    'Lettuce, chicken, croutons, parmesan cheese',
    350,
    10
  ),

  new Product(
    5,
    'Crispy Fries',
    'Golden crispy french fries',
    22,
    '/fries.png',
    'Sides',
    'Burger House',
    'Potatoes, oil, salt',
    400,
    15
  )
    ,

  new Product(
    6,
    'Crispy Chicken',
    'Golden crispy fried chicken',
    49,
    '/wasili-menu/chicken.webp',
    'Chicken',
    'Chicken House',
    'Chicken, flour, spices, oil',
    580,
    20
  ),

  new Product(
    7,
    'Salmon Sushi',
    'Fresh salmon sushi rolls',
    65,
    '/wasili-menu/sushi.webp',
    'Sushi',
    'Tokyo Sushi',
    'Salmon, rice, avocado, seaweed',
    420,
    25
  ),

  new Product(
    8,
    'Chicken Sandwich',
    'Grilled chicken sandwich with vegetables',
    38,
    '/wasili-menu/sandwich.webp',
    'Sandwiches',
    'Sandwich House',
    'Bread, chicken, lettuce, tomato',
    450,
    15
  ),

  new Product(
    9,
    'Grilled Salmon',
    'Grilled salmon with fresh lemon',
    89,
    '/wasili-menu/salmon.webp',
    'Seafood',
    'Sea Restaurant',
    'Salmon, lemon, garlic, olive oil',
    520,
    30
  ),

  new Product(
    10,
    'Chocolate Cake',
    'Rich chocolate cake with chocolate sauce',
    35,
    '/wasili-menu/cake.webp',
    'Desserts',
    'Sweet House',
    'Chocolate, flour, eggs, butter',
    480,
    10
  ),

  new Product(
    11,
    'Fresh Lemonade',
    'Cold lemonade with fresh mint',
    18,
    '/wasili-menu/lemonade.webp',
    'Drinks',
    'Fresh Drinks',
    'Lemon, mint, sugar, water',
    120,
    5
  ),

  new Product(
    12,
    "Cheeseburger",
    "Beef, melted cheddar, pickles, brioche",
    49,
    "/wasili-menu/cheeseburger.webp",
    "Burgers",
    "Burger House",
    "Beef, melted cheddar, pickles, brioche",
    710,
    20
  ),

  new Product(
    13,
    "Mushroom Burger",
    "Beef, sautéed mushrooms, onion, garlic mayo",
    54,
    "/wasili-menu/mushroom-burger.webp",
    "Burgers",
    "Burger House",
    "Beef, sautéed mushrooms, onion, garlic mayo",
    690,
    22
  ),

  new Product(
    14,
    "Lasagna",
    "Pasta sheets, tomato sauce, ricotta, mozzarella",
    56,
    "/wasili-menu/lasagna.webp",
    "Italian",
    "Italian Kitchen",
    "Pasta sheets, tomato sauce, ricotta, mozzarella",
    630,
    25
  ),

  new Product(
    15,
    "Greek Salad",
    "Feta, cucumber, tomato, olives",
    36,
    "/wasili-menu/greek.webp",
    "Salads",
    "Fresh Kitchen",
    "Feta, cucumber, tomato, olives",
    310,
    10
  ),

  new Product(
    16,
    "Avocado Salad",
    "Avocado, greens, lemon, olive oil",
    42,
    "/wasili-menu/avocado.webp",
    "Salads",
    "Fresh Kitchen",
    "Avocado, greens, lemon, olive oil",
    340,
    10
  ),

  new Product(
    17,
    "Onion Rings",
    "Onion, breadcrumbs, flour, oil",
    24,
    "/wasili-menu/rings.webp",
    "Sides",
    "Burger House",
    "Onion, breadcrumbs, flour, oil",
    370,
    12
  ),

  new Product(
    18,
    "Garlic Bread",
    "Baguette, garlic, parsley, butter",
    19,
    "/wasili-menu/garlic.webp",
    "Sides",
    "Italian Kitchen",
    "Baguette, garlic, parsley, butter",
    280,
    8
  ),

  new Product(
    19,
    "Grilled Chicken",
    "Chicken breast, lemon, herbs",
    52,
    "/wasili-menu/grilled.webp",
    "Chicken",
    "Chicken House",
    "Chicken breast, lemon, herbs",
    390,
    22
  ),

  new Product(
    20,
    "Buffalo Wings",
    "Chicken wings, hot sauce, butter",
    44,
    "/wasili-menu/wings.webp",
    "Chicken",
    "Chicken House",
    "Chicken wings, hot sauce, butter",
    540,
    20
  ),

  new Product(
    21,
    "Avocado Maki",
    "Avocado, rice, nori",
    39,
    "/wasili-menu/maki.webp",
    "Sushi",
    "Tokyo Sushi",
    "Avocado, rice, nori",
    290,
    15
  ),

  new Product(
    22,
    "Shrimp Roll",
    "Shrimp, rice, cucumber, nori",
    59,
    "/wasili-menu/shrimp-roll.webp",
    "Sushi",
    "Tokyo Sushi",
    "Shrimp, rice, cucumber, nori",
    370,
    18
  ),

  new Product(
    23,
    "Tuna Sandwich",
    "Tuna, bread, lettuce, mayonnaise",
    34,
    "/wasili-menu/tuna.webp",
    "Sandwiches",
    "Sandwich House",
    "Tuna, bread, lettuce, mayonnaise",
    410,
    10
  ),

  new Product(
    24,
    "Caprese Sandwich",
    "Mozzarella, tomato, basil, bread",
    37,
    "/wasili-menu/caprese.webp",
    "Sandwiches",
    "Sandwich House",
    "Mozzarella, tomato, basil, bread",
    430,
    10
  ),

  new Product(
    25,
    "Garlic Shrimp",
    "Shrimp, garlic, parsley, lemon",
    76,
    "/wasili-menu/shrimp.webp",
    "Seafood",
    "Sea Restaurant",
    "Shrimp, garlic, parsley, lemon",
    360,
    18
  ),

  new Product(
    26,
    "Crispy Fish",
    "White fish, breadcrumbs, lemon",
    69,
    "/wasili-menu/fish.webp",
    "Seafood",
    "Sea Restaurant",
    "White fish, breadcrumbs, lemon",
    470,
    20
  ),

  new Product(
    27,
    "Strawberry Cheesecake",
    "Cream cheese, strawberries, biscuits",
    38,
    "/wasili-menu/cheesecake.webp",
    "Desserts",
    "Sweet House",
    "Cream cheese, strawberries, biscuits",
    450,
    5
  ),

  new Product(
    28,
    "Chocolate Brownie",
    "Dark chocolate, butter, eggs, flour",
    28,
    "/wasili-menu/brownie.webp",
    "Desserts",
    "Sweet House",
    "Dark chocolate, butter, eggs, flour",
    390,
    5
  ),

  new Product(
    29,
    "Iced Coffee",
    "Espresso, milk, ice",
    20,
    "/wasili-menu/coffee.webp",
    "Drinks",
    "Fresh Drinks",
    "Espresso, milk, ice",
    140,
    5
  ),

  new Product(
    30,
    "Orange Juice",
    "Freshly squeezed oranges",
    19,
    "/wasili-menu/orange.webp",
    "Drinks",
    "Fresh Drinks",
    "Freshly squeezed oranges",
    110,
    5
  )

];

export const users: User[] = [

  new User(
    'demo.male@example.com',
    'Demo1234',
    'Demo User',
    '2000-04-10',
    'Male'
  ),

  new User(
    'demo.female@example.com',
    'Demo5678',
    'Demo Customer',
    '2001-03-02',
    'Female'
  )

];
