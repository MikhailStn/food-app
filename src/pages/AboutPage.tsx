import styles from './AboutPage.module.scss';
import lunchImg from '../assets/lunch.jpg';

const topDishes = [
  { id: 1, name: 'Лазанья', count: 185, price: '385 ₽' },
  { id: 2, name: 'Том Ям с креветками', count: 161, price: '365 ₽' },
  { id: 3, name: 'Норвежский суп', count: 144, price: '270 ₽' },
  { id: 4, name: 'Жареная картошка с грибами', count: 132, price: '150 ₽' },
  { id: 5, name: 'Котлеты из курицы с картофельным пюре', count: 128, price: '225 ₽' },
];

export default function AboutPage() {
  return (
    <main>
      <section className={styles.about} id="about">
        <div className={styles.about__container}>
          <img className={styles.about__image} src={lunchImg} alt="lunch" />
          <div className={styles.about__text}>
            <h2 className={styles.about__title}>О нас</h2>
            <p className={styles.about__description}>
              Food Construct - доставка бизнес ланчей по всей Москве. Мы
              привезем вам горячую вкусную еду к назначенному времени.
            </p>
            <h2 className={`${styles.about__title} ${styles.advantages}`}>
              Преимущества Food Construct
            </h2>
            <ul className={styles.about__advantages_list}>
              <li className={styles.about__advantages_item}>
                Привозим обед к назначенному времени без опозданий
              </li>
              <li className={styles.about__advantages_item}>
                Надежно упаковываем блюда в удобные контейнеры бесплатно
              </li>
              <li className={styles.about__advantages_item}>
                Доставляем ланчи весь день с 7:00 - 23:00
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.table} id="table">
        <div className={styles.table__container}>
          <h2 className={styles.table__container_title}>Топ 5 популярных блюд</h2>
          <div className={styles.table__wrapper}>
            <table className={styles.customTable}>
              <thead>
                <tr>
                  <th>№</th>
                  <th>Название</th>
                  <th>Кол-во заказов в неделю</th>
                  <th>Цена</th>
                </tr>
              </thead>
              <tbody>
                {topDishes.map((dish) => (
                  <tr key={dish.id}>
                    <td className="col-number">{dish.id}</td>
                    <td className="col-name">{dish.name}</td>
                    <td className="col-count">{dish.count}</td>
                    <td className="col-price">{dish.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}