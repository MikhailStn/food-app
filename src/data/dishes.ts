export interface Dish {
  keyword: string;
  category: 'soup' | 'main' | 'salad' | 'drink' | 'dessert';
  name: string;
  price: number;
  count: string;
  image: string;
  kind: string; // Новое обязательное поле по ТЗ ЛР5
}

export const DISHES: Dish[] = [
  // --- СУПЫ ---
  {
    keyword: 'gaspacho',
    category: 'soup',
    name: 'Гаспачо',
    price: 195,
    count: '350 г',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80',
    kind: 'veg'
  },
  {
    keyword: 'mushroom_soup',
    category: 'soup',
    name: 'Грибной суп-пюре',
    price: 185,
    count: '330 г',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80',
    kind: 'veg'
  },
  {
    keyword: 'norwegian_soup',
    category: 'soup',
    name: 'Норвежский суп',
    price: 270,
    count: '330 г',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80',
    kind: 'fish'
  },
  {
    keyword: 'ramen',
    category: 'soup',
    name: 'Рамен',
    price: 375,
    count: '425 г',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
    kind: 'meat'
  },
  {
    keyword: 'tom_yum',
    category: 'soup',
    name: 'Том ям с креветками',
    price: 650,
    count: '500 г',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80',
    kind: 'fish'
  },
  {
    keyword: 'chicken_soup',
    category: 'soup',
    name: 'Куриный суп',
    price: 330,
    count: '350 г',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80',
    kind: 'meat'
  },

  // --- ГЛАВНЫЕ БЛЮДА ---
  {
    keyword: 'lasagna',
    category: 'main',
    name: 'Лазанья',
    price: 385,
    count: '310 г',
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=600&q=80',
    kind: 'meat'
  },
  {
    keyword: 'chicken_cutlets',
    category: 'main',
    name: 'Котлеты из курицы с картофельным пюре',
    price: 225,
    count: '280 г',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=80',
    kind: 'meat'
  },
  {
    keyword: 'fish_cutlet',
    category: 'main',
    name: 'Рыбная котлета с рисом и спаржей',
    price: 320,
    count: '270 г',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    kind: 'fish'
  },
  {
    keyword: 'pizza_margarita',
    category: 'main',
    name: 'Пицца Маргарита',
    price: 450,
    count: '470 г',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    kind: 'veg'
  },
  {
    keyword: 'pasta_shrimp',
    category: 'main',
    name: 'Паста с креветками',
    price: 340,
    count: '280 г',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80',
    kind: 'fish'
  },
  {
    keyword: 'fried_potatoes',
    category: 'main',
    name: 'Жареная картошка с грибами',
    price: 150,
    count: '250 г',
    image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=600&q=80',
    kind: 'veg'
  },

  // --- САЛАТЫ И СТАРТЕРЫ ---
  {
    keyword: 'caesar_salad',
    category: 'salad',
    name: 'Салат Цезарь с курицей',
    price: 290,
    count: '220 г',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    kind: 'meat'
  },
  {
    keyword: 'tuna_salad',
    category: 'salad',
    name: 'Салат с тунцом',
    price: 320,
    count: '250 г',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    kind: 'fish'
  },
  {
    keyword: 'caprese_salad',
    category: 'salad',
    name: 'Салат Капрезе',
    price: 270,
    count: '200 г',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    kind: 'veg'
  },
  {
    keyword: 'french_fries_caesar',
    category: 'salad',
    name: 'Картофель фри с соусом Цезарь',
    price: 280,
    count: '235 г',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
    kind: 'veg'
  },
  {
    keyword: 'french_fries_ketchup',
    category: 'salad',
    name: 'Картофель фри с кетчупом',
    price: 235,
    count: '235 г',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
    kind: 'veg'
  },
  {
    keyword: 'greek_salad',
    category: 'salad',
    name: 'Греческий салат',
    price: 260,
    count: '210 г',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    kind: 'veg'
  },

  // --- НАПИТКИ ---
  {
    keyword: 'orange_juice',
    category: 'drink',
    name: 'Апельсиновый сок',
    price: 120,
    count: '300 мл',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
    kind: 'cold'
  },
  {
    keyword: 'apple_juice',
    category: 'drink',
    name: 'Яблочный сок',
    price: 90,
    count: '300 мл',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80',
    kind: 'cold'
  },
  {
    keyword: 'carrot_juice',
    category: 'drink',
    name: 'Морковный сок',
    price: 110,
    count: '300 мл',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
    kind: 'cold'
  },
  {
    keyword: 'cappuccino',
    category: 'drink',
    name: 'Капучино',
    price: 180,
    count: '250 мл',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80',
    kind: 'hot'
  },
  {
    keyword: 'green_tea',
    category: 'drink',
    name: 'Зеленый чай',
    price: 140,
    count: '400 мл',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    kind: 'hot'
  },
  {
    keyword: 'black_tea',
    category: 'drink',
    name: 'Черный чай',
    price: 140,
    count: '400 мл',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    kind: 'hot'
  },

  // --- ДЕСЕРТЫ ---
  {
    keyword: 'baklava',
    category: 'dessert',
    name: 'Пахлава',
    price: 220,
    count: '300 г',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80',
    kind: 'large'
  },
  {
    keyword: 'cheesecake',
    category: 'dessert',
    name: 'Чизкейк',
    price: 240,
    count: '125 г',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
    kind: 'medium'
  },
  {
    keyword: 'chocolate_cheesecake',
    category: 'dessert',
    name: 'Шоколадный чизкейк',
    price: 260,
    count: '125 г',
    image: 'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?auto=format&fit=crop&w=600&q=80',
    kind: 'medium'
  },
  {
    keyword: 'donuts',
    category: 'dessert',
    name: 'Пончики (3 штуки)',
    price: 410,
    count: '250 г',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=600&q=80',
    kind: 'large'
  },
  {
    keyword: 'eclair',
    category: 'dessert',
    name: 'Эклер',
    price: 150,
    count: '70 г',
    image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=600&q=80',
    kind: 'small'
  },
  {
    keyword: 'macaron',
    category: 'dessert',
    name: 'Макарун',
    price: 120,
    count: '50 г',
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=600&q=80',
    kind: 'small'
  }
];