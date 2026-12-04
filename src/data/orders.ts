import { createApiUrl } from './dishes';

export const orderDishFields = [
  ['soup_id', 'Суп'],
  ['main_course_id', 'Основное блюдо'],
  ['salad_id', 'Салат или стартер'],
  ['drink_id', 'Напиток'],
  ['dessert_id', 'Десерт'],
] as const;

export interface OrderDelivery {
  full_name: string;
  email: string;
  phone: string;
  delivery_address: string;
  delivery_type: 'now' | 'by_time';
  delivery_time: string | null;
  comment: string | null;
}

type DishField = typeof orderDishFields[number][0];

export interface Order extends OrderDelivery, Partial<Record<DishField, number | null>> {
  id: number;
  created_at: string;
}

async function request(path: string, init?: RequestInit): Promise<unknown> {
  const timeout = AbortSignal.timeout(12_000);
  const signal = init?.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
  const response = await fetch(createApiUrl(path), { ...init, signal });
  const result = await response.json().catch(() => null);
  if (typeof result?.error === 'string') throw new Error(result.error);
  if (!response.ok) throw new Error('Ошибка сервера (HTTP ' + response.status + ').');
  return result;
}

export async function loadOrders(signal: AbortSignal): Promise<Order[]> {
  const result = await request('orders', { signal });
  if (!Array.isArray(result)) throw new Error('Сервер вернул историю в неожиданном формате.');
  return result;
}

export async function updateOrder(id: number, changes: Partial<OrderDelivery>): Promise<Order> {
  const result = await request('orders/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  }) as Order | null;
  if (result?.id !== id) throw new Error('Сервер не подтвердил изменение заказа.');
  return result;
}

export async function deleteOrder(id: number): Promise<void> {
  await request('orders/' + id, { method: 'DELETE' });
}
