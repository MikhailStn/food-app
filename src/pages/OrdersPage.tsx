import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { loadDishes, type Dish } from '../data/dishes';
import { deleteOrder, loadOrders, orderDishFields, updateOrder, type Order, type OrderDelivery } from '../data/orders';
import styles from './OrdersPage.module.scss';

const deliveryFields = [
  ['full_name', 'Имя получателя', 'text'],
  ['delivery_address', 'Адрес доставки', 'text'],
  ['phone', 'Телефон', 'tel'],
  ['email', 'Email', 'email'],
] as const;

const titles = { view: 'Просмотр заказа', edit: 'Редактирование заказа', delete: 'Удаление заказа' };
type Action = keyof typeof titles;
type DishLine = { id: number; label: string; dish?: Dish };

const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'Europe/Moscow',
});
const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Moscow',
});
const priceFormat = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 2, minimumFractionDigits: 0 });

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : dateFormat.format(date);
}

function deliveryLabel(order: Order) {
  return order.delivery_type === 'by_time'
    ? order.delivery_time?.slice(0, 5) || '—'
    : 'Как можно скорее (с 7:00 до 23:00)';
}

function totalLabel(lines: DishLine[]) {
  return lines.length && lines.every(line => line.dish)
    ? priceFormat.format(lines.reduce((total, line) => total + (line.dish?.price ?? 0), 0))
    : '—';
}

function errorMessage(error: unknown) {
  if (error instanceof DOMException && error.name === 'TimeoutError') return 'Сервер не ответил вовремя.';
  if (error instanceof TypeError) return 'Нет связи с сервером.';
  return error instanceof Error ? error.message : 'Неизвестная ошибка.';
}

function OrderDialog({ action, order, lines, onClose, onUpdated, onDeleted }: {
  action: Action;
  order: Order;
  lines: DishLine[];
  onClose: () => void;
  onUpdated: (order: Order) => void;
  onDeleted: (id: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [deliveryType, setDeliveryType] = useState(order.delivery_type);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  function close() {
    if (!pending.current) onClose();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    if (action === 'view') {
      close();
      return;
    }

    const formData = new FormData(event.currentTarget);
    const changes: Partial<OrderDelivery> = {};
    if (action === 'edit') {
      for (const [field] of deliveryFields) {
        const value = String(formData.get(field) ?? '').trim();
        if (!value) {
          setError('Заполните все обязательные поля.');
          return;
        }
        if (value !== order[field]) changes[field] = value;
      }

      const comment = String(formData.get('comment') ?? '');
      if (comment !== (order.comment ?? '')) changes.comment = comment;
      if (deliveryType !== order.delivery_type) changes.delivery_type = deliveryType;

      if (deliveryType === 'by_time') {
        const time = String(formData.get('delivery_time') ?? '');
        if (deliveryType !== order.delivery_type || time !== order.delivery_time?.slice(0, 5)) {
          if (time < timeFormat.format(new Date())) {
            setError('Выберите время не раньше текущего времени по Москве.');
            return;
          }
          changes.delivery_time = time;
        }
      }

      if (!Object.keys(changes).length) {
        close();
        return;
      }
    }

    setError('');
    pending.current = true;
    setBusy(true);
    try {
      if (action === 'delete') {
        await deleteOrder(order.id);
        onDeleted(order.id);
      } else {
        onUpdated(await updateOrder(order.id, changes));
      }
    } catch (error) {
      setError((action === 'delete' ? 'Не удалось удалить заказ. ' : 'Не удалось сохранить заказ. ') + errorMessage(error));
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="order-dialog-title"
      onCancel={event => { event.preventDefault(); close(); }}>
      <header className={styles.dialogHeader}>
        <h3 id="order-dialog-title">{titles[action]}</h3>
        <button type="button" className={styles.close} aria-label="Закрыть" onClick={close} disabled={busy}>×</button>
      </header>
      <form onSubmit={submit} aria-busy={busy}>
        {action === 'delete' ? <p>Вы уверены, что хотите удалить заказ?</p> : (
          <>
            <dl className={styles.details}><dt>Дата оформления</dt><dd>{formatDate(order.created_at)}</dd></dl>
            <h4>Доставка</h4>
            {action === 'edit' ? (
              <fieldset className={styles.fields} disabled={busy}>
                {deliveryFields.map(([field, label, type]) => (
                  <label key={field}>{label}<input name={field} type={type} defaultValue={order[field]} required /></label>
                ))}
                <label>Способ доставки
                  <select value={deliveryType} onChange={event => setDeliveryType(event.target.value === 'by_time' ? 'by_time' : 'now')}>
                    <option value="now">Как можно скорее</option>
                    <option value="by_time">К указанному времени</option>
                  </select>
                </label>
                {deliveryType === 'by_time' && (
                  <label>Время доставки
                    <input type="time" name="delivery_time" min="07:00" max="23:00" step={300}
                      defaultValue={order.delivery_time?.slice(0, 5) ?? ''} required />
                  </label>
                )}
                <label>Комментарий<textarea name="comment" rows={3} defaultValue={order.comment ?? ''} /></label>
              </fieldset>
            ) : (
              <>
                <dl className={styles.details}>
                  {deliveryFields.map(([field, label]) => <div key={field}><dt>{label}</dt><dd>{order[field]}</dd></div>)}
                  <dt>Время доставки</dt><dd>{deliveryLabel(order)}</dd>
                </dl>
                <h4>Комментарий</h4>
                <p className={styles.comment}>{order.comment || '—'}</p>
              </>
            )}
            <h4>Состав заказа</h4>
            <dl className={styles.details}>
              {lines.map(({ id, label, dish }) => (
                <div key={label}><dt>{label}</dt><dd>{dish ? dish.name + ' (' + priceFormat.format(dish.price) + ')' : 'Блюдо № ' + id}</dd></div>
              ))}
            </dl>
            <p><strong>Стоимость заказа</strong> {totalLabel(lines)}</p>
          </>
        )}
        {error && <p className={styles.error} role="alert">{error}</p>}
        <footer className={styles.dialogActions}>
          {action !== 'view' && <button type="button" onClick={close} disabled={busy}>Отмена</button>}
          <button type="submit" className={action === 'delete' ? styles.danger : styles.primary} disabled={busy}>
            {action === 'view' ? 'Ок' : busy ? 'Подождите…' : action === 'edit' ? 'Сохранить' : 'Да'}
          </button>
        </footer>
      </form>
    </dialog>
  );
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [catalogError, setCatalogError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [active, setActive] = useState<{ order: Order; action: Action } | null>(null);
  const [notice, setNotice] = useState('');
  const actionButton = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const history = await loadOrders(controller.signal);
        if (!controller.signal.aborted) setOrders(history);
        if (history.length) {
          try {
            const menu = await loadDishes(AbortSignal.any([controller.signal, AbortSignal.timeout(12_000)]));
            if (!controller.signal.aborted) setDishes(menu);
          } catch (error) {
            if (!controller.signal.aborted) setCatalogError('Не удалось загрузить названия и цены блюд. ' + errorMessage(error));
          }
        }
      } catch (error) {
        if (!controller.signal.aborted) setLoadError('Не удалось загрузить историю заказов. ' + errorMessage(error));
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [attempt]);

  const menu = new Map(dishes.map(dish => [dish.id, dish]));
  const sortedOrders = [...orders].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at) || b.id - a.id);

  function getLines(order: Order): DishLine[] {
    return orderDishFields.flatMap(([field, label]) => {
      const id = order[field];
      return id == null ? [] : [{ id, label, dish: menu.get(id) }];
    });
  }

  function retry() {
    setLoading(true);
    setLoadError('');
    setCatalogError('');
    setAttempt(value => value + 1);
  }

  function closeDialog() {
    setActive(null);
    requestAnimationFrame(() => {
      const button = actionButton.current;
      if (button?.isConnected) button.focus();
      else heading.current?.focus();
    });
  }

  return (
    <section className={styles.page} aria-labelledby="orders-title">
      <h2 id="orders-title" tabIndex={-1} ref={heading}>История заказов</h2>
      <div role="status">{notice && <p className={styles.success}>{notice}</p>}</div>
      {loading ? <p className={styles.panel} role="status">Загрузка заказов…</p> : (
        <>
          {(loadError || catalogError) && (
            <div className={styles.panel}>
              <p role="alert">{loadError || catalogError}</p>
              <button type="button" onClick={retry}>Повторить загрузку</button>
            </div>
          )}
          {!loadError && (sortedOrders.length ? (
            <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="Таблица заказов">
              <table>
                <thead><tr>
                  <th scope="col">№</th><th scope="col">Дата оформления</th><th scope="col">Состав заказа</th>
                  <th scope="col">Стоимость</th><th scope="col">Время доставки</th><th scope="col">Действия</th>
                </tr></thead>
                <tbody>
                  {sortedOrders.map((order, index) => {
                    const lines = getLines(order);
                    return (
                      <tr key={order.id}>
                        <td>{index + 1}</td>
                        <td>{formatDate(order.created_at)}</td>
                        <td>{lines.map(line => line.dish?.name ?? 'Блюдо № ' + line.id).join(', ') || '—'}</td>
                        <td>{totalLabel(lines)}</td>
                        <td>{deliveryLabel(order)}</td>
                        <td><div className={styles.rowActions}>
                          {([['view', 'Подробнее'], ['edit', 'Редактировать'], ['delete', 'Удалить']] as const).map(([action, label]) => (
                            <button key={action} type="button" aria-label={label + ' заказ № ' + (index + 1)}
                              onClick={event => {
                                actionButton.current = event.currentTarget;
                                setNotice('');
                                setActive({ order, action });
                              }}>{label}</button>
                          ))}
                        </div></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : <p className={styles.panel}>У вас пока нет заказов. <Link to="/lunch">Собрать ланч</Link></p>)}
        </>
      )}
      {active && <OrderDialog action={active.action} order={active.order} lines={getLines(active.order)} onClose={closeDialog}
        onUpdated={updated => {
          setOrders(previous => previous.map(order => order.id === updated.id ? { ...order, ...updated } : order));
          setNotice('Заказ успешно изменён.');
          closeDialog();
        }}
        onDeleted={id => {
          setOrders(previous => previous.filter(order => order.id !== id));
          setNotice('Заказ успешно удалён.');
          closeDialog();
        }} />}
    </section>
  );
}
