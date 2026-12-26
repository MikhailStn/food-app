import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { DishCard } from '../components/DishCard';
import { Modal } from '../components/Modal';
import { createApiUrl, type Dish } from '../data/dishes';
import { validateOrderCombo } from '../data/validateOrderCombo';
import { useLunchOrder } from '../hooks/useLunchOrder';
import styles from './LunchPage.module.scss';

const ORDER_FIELDS = [
  { category: 'soup', label: 'Суп', field: 'soup_id' },
  { category: 'main', label: 'Главное блюдо', field: 'main_course_id' },
  { category: 'salad', label: 'Салат/стартер', field: 'salad_id' },
  { category: 'drink', label: 'Напиток', field: 'drink_id' },
  { category: 'dessert', label: 'Десерт', field: 'dessert_id' },
] satisfies { category: Dish['category']; label: string; field: string }[];

export default function CheckoutPage() {
  const { loadStatus, retryLoad, selected, selectedDishes, totalPrice, removeDishes } = useLunchOrder();
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deliveryType, setDeliveryType] = useState('now');
  const pending = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const comboError = validateOrderCombo(selected);
    if (comboError) {
      setMessage(comboError);
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const data: Record<string, string | number> = {
      ...Object.fromEntries(
        [...formData].map(([name, value]) => [name, String(value)]),
      ),
      subscribe: formData.has('subscribe') ? 1 : 0,
    };

    if (data.delivery_type === 'by_time') {
      const time = String(data.delivery_time ?? '');
      const now = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Moscow',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date());
      if (!time || time < now) {
        setMessage('Укажите время доставки не раньше текущего времени по Москве.');
        return;
      }
    } else {
      delete data.delivery_time;
    }

    for (const { category, field } of ORDER_FIELDS) {
      const dish = selected[category];
      if (dish) data[field] = dish.id;
    }

    pending.current = true;
    setSubmitting(true);
    try {
      const response = await fetch(createApiUrl('orders'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => null);
      if (typeof result?.error === 'string') {
        throw new Error(result.error);
      }
      if (!response.ok) {
        throw new Error('Ошибка сервера (HTTP ' + response.status + ').');
      }
      if (!Number.isInteger(result?.id)) {
        throw new Error('Сервер не подтвердил создание заказа.');
      }

      removeDishes(selectedDishes.map(dish => dish.id));
      form.reset();
      setMessage('Заказ оформлен.');
    } catch (error) {
      setMessage('Не удалось оформить заказ. ' + (error instanceof Error ? error.message : 'Попробуйте ещё раз.'));
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }

  return (
    <div className={styles.checkoutPage}>
      <section className={styles.dishSection}>
        <h2 className={styles.dishSectionTitle}>Состав заказа</h2>
        {loadStatus ? <div><p role="status">{loadStatus}</p>{loadStatus !== 'Загрузка меню…' && <button type="button" onClick={retryLoad}>Повторить загрузку</button>}</div> : selectedDishes.length === 0 ? (
          <p className={styles.checkoutEmpty}>Ничего не выбрано. Чтобы добавить блюда в заказ, перейдите на страницу <Link to="/lunch">Собрать ланч</Link>.</p>
        ) : (
          <div className={styles.dishGrid}>
            {selectedDishes.map(dish => (
              <DishCard key={dish.id} dish={dish} actionLabel="Удалить"
                onAction={() => { if (!pending.current) removeDishes([dish.id]); }} />
            ))}
          </div>
        )}
      </section>

      <section className={styles.orderSection} id="order">
        <h2 className={styles.orderSectionTitle}>Оформление заказа</h2>
        <form className={styles.orderForm} onSubmit={handleSubmit} onReset={() => setDeliveryType('now')}>
          <div className={styles.orderFormGrid}>
            <div className={styles.orderFormFieldset}>
              <h3 className={styles.orderFormLegend}>Ваш заказ</h3>

              <div className={styles.selectedDishesBlock}>
                {ORDER_FIELDS.map(({ category, label }) => {
                  const dish = selected[category];
                  return (
                    <div key={category} className={styles.orderCategoryItem}>
                      <h4>{label}</h4>
                      <p>{dish ? dish.name + ' ' + dish.price + ' ₽' : category === 'main' ? 'Не выбрано' : 'Не выбран'}</p>
                    </div>
                  );
                })}
                <div className={styles.orderTotalItem}>
                  <h4>Стоимость заказа</h4>
                  <p>{totalPrice} ₽</p>
                </div>
              </div>

              <div className={styles.orderFormField} style={{ marginTop: '16px' }}>
                <label className={styles.orderFormLabel} htmlFor="comment-textarea">Комментарии к заказу</label>
                <textarea className={styles.orderFormTextarea} id="comment-textarea" name="comment" rows={5} />
              </div>
            </div>

            <fieldset className={styles.orderFormFieldset}>
              <legend className={styles.orderFormLegend}>Ваши данные</legend>

              <div className={styles.orderFormField}>
                <label className={styles.orderFormLabel} htmlFor="customer-name">Имя</label>
                <input className={styles.orderFormInput} type="text" id="customer-name" name="full_name" required />
              </div>

              <div className={styles.orderFormField}>
                <label className={styles.orderFormLabel} htmlFor="customer-email">Email</label>
                <input className={styles.orderFormInput} type="email" id="customer-email" name="email" required />
              </div>

              <div className={`${styles.orderFormField} ${styles.orderFormFieldCheckbox}`}>
                <label className={styles.orderFormCheckboxLabel}>
                  <input type="checkbox" name="subscribe" value="1" defaultChecked />
                  Получать информацию о скидках и акциях
                </label>
              </div>

              <div className={styles.orderFormField}>
                <label className={styles.orderFormLabel} htmlFor="customer-phone">Номер телефона</label>
                <input className={styles.orderFormInput} type="tel" id="customer-phone" name="phone" required />
              </div>

              <div className={styles.orderFormField}>
                <label className={styles.orderFormLabel} htmlFor="customer-address">Адрес доставки</label>
                <input className={styles.orderFormInput} type="text" id="customer-address" name="delivery_address" required />
                <span className={styles.orderFormHint}>Доставка осуществляется только по Москве</span>
              </div>

              <div className={styles.orderFormField}>
                <span className={styles.orderFormLabel}>Время доставки:</span>
                <label className={styles.orderFormRadioLabel}>
                  <input type="radio" name="delivery_type" value="now" checked={deliveryType === 'now'} onChange={() => setDeliveryType('now')} required />
                  Как можно скорее
                </label>
                <label className={styles.orderFormRadioLabel}>
                  <input type="radio" name="delivery_type" value="by_time" checked={deliveryType === 'by_time'} onChange={() => setDeliveryType('by_time')} required />
                  К указанному времени
                </label>
              </div>

              <div className={styles.orderFormField}>
                <label className={styles.orderFormLabel} htmlFor="delivery-time">Укажите время доставки</label>
                <input className={styles.orderFormInput} type="time" id="delivery-time" name="delivery_time" min="07:00" max="23:00" step={300}
                  disabled={deliveryType !== 'by_time'} required={deliveryType === 'by_time'} />
                <span className={styles.orderFormHint}>Доступное время доставки с 7:00 до 23:00</span>
              </div>

              <div className={styles.orderFormButtons}>
                <button className={`${styles.orderFormBtn} ${styles.orderFormBtnReset}`} type="reset" disabled={submitting}>Сбросить</button>
                <button className={`${styles.orderFormBtn} ${styles.orderFormBtnSubmit}`} type="submit" disabled={submitting || Boolean(loadStatus)}>{submitting ? 'Отправка…' : 'Отправить'}</button>
              </div>
            </fieldset>
          </div>
        </form>
      </section>

      <Modal isOpen={Boolean(message)} message={message ?? ''} onClose={() => setMessage(null)} />
    </div>
  );
}
