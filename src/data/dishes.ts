export interface Dish {
  id: number;
  keyword: string;
  category: 'soup' | 'main' | 'salad' | 'drink' | 'dessert';
  name: string;
  price: number;
  count: string;
  image: string;
  kind: string;
}

type ApiDish = Omit<Dish, 'category'> & {
  category: Dish['category'] | 'main-course';
};

const API_BASE = 'https://web-basics-api-gagashaggy.msk1.amvera.tech/labs/api/';

export function createApiUrl(path: string): URL {
  const apiKey = import.meta.env.VITE_DISHES_API_KEY?.trim();

  if (!apiKey) {
    throw new Error('Для загрузки меню укажите VITE_DISHES_API_KEY в файле .env.local.');
  }

  const url = new URL(path, API_BASE);
  url.searchParams.set('api_key', apiKey);

  return url;
}

export async function loadDishes(signal?: AbortSignal): Promise<Dish[]> {
  const url = createApiUrl('dishes/default');
  const apiKey = url.searchParams.get('api_key')!;

  const response = await fetch(url, { method: 'GET', signal });
  if (!response.ok) {
    throw new Error(`Не удалось загрузить меню (HTTP ${response.status}).`);
  }

  const dishes: ApiDish[] = await response.json();
  if (!Array.isArray(dishes)) {
    throw new Error('Сервер вернул меню в неожиданном формате.');
  }

  return dishes.map(dish => {
    const imageUrl = new URL(dish.image, API_BASE);
    if (imageUrl.origin === url.origin && imageUrl.pathname.startsWith('/labs/api/')) {
      imageUrl.searchParams.set('api_key', apiKey);
    }

    return {
      ...dish,
      category: dish.category === 'main-course' ? 'main' : dish.category,
      image: imageUrl.href,
    };
  });
}
