import { useEffect, useState } from 'react';
import { loadDishes, type Dish } from '../data/dishes';

const STORAGE_KEY = 'food-app:order';
type Category = Dish['category'];
export type Selection = Partial<Record<Category, Dish>>;

function readOrder(): number[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(ids) ? ids.filter(Number.isInteger) : [];
  } catch {
    return [];
  }
}

export function useLunchOrder() {
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [ids, setIds] = useState(readOrder);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loadStatus, setLoadStatus] = useState<string | null>('Загрузка меню…');

  useEffect(() => {
    const controller = new AbortController();

    loadDishes(AbortSignal.any([controller.signal, AbortSignal.timeout(12_000)]))
      .then(loadedDishes => {
        if (controller.signal.aborted) return;
        setDishes(loadedDishes);
        setLoadStatus(null);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setLoadStatus(error instanceof TypeError || (error instanceof DOMException && error.name === 'TimeoutError')
          ? 'Нет связи с сервером меню. Попробуйте загрузить его снова.'
          : error instanceof Error ? error.message : 'Не удалось загрузить меню.');
      });

    return () => controller.abort();
  }, [loadAttempt]);

  useEffect(() => {
    function syncOrder(event: StorageEvent) {
      if (event.key === STORAGE_KEY || event.key === null) setIds(readOrder());
    }

    window.addEventListener('storage', syncOrder);
    return () => window.removeEventListener('storage', syncOrder);
  }, [loadAttempt]);

  const selected: Selection = {};
  for (const dish of dishes) {
    if (ids.includes(dish.id)) selected[dish.category] = dish;
  }

  const selectedDishes = Object.values(selected);
  const totalPrice = selectedDishes.reduce((total, dish) => total + dish.price, 0);

  function saveOrder(nextIds: number[]) {
    if (nextIds.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));
    else localStorage.removeItem(STORAGE_KEY);
    setIds(nextIds);
  }

  function selectDish(dish: Dish) {
    const categoryIds = dishes.filter(item => item.category === dish.category).map(item => item.id);
    saveOrder([...readOrder().filter(id => !categoryIds.includes(id)), dish.id]);
  }

  function removeDishes(dishIds: number[]) {
    saveOrder(readOrder().filter(id => !dishIds.includes(id)));
  }

  function retryLoad() {
    setLoadStatus('Загрузка меню…');
    setLoadAttempt(attempt => attempt + 1);
  }

  return { dishes, loadStatus, retryLoad, selected, selectedDishes, totalPrice, selectDish, removeDishes };
}
