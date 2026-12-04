import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.scss';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <h1><Link to="/" className={styles.header__logo}>Food Construct</Link></h1>
        <nav className={styles.header__nav}>
          <ul className={styles.header__nav_list}>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => isActive ? `${styles.header__nav_link} ${styles.active}` : styles.header__nav_link}
              >
                О нас
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/lunch"
                className={({ isActive }) => isActive ? `${styles.header__nav_link} ${styles.active}` : styles.header__nav_link}
              >
                Собрать ланч
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/checkout"
                className={({ isActive }) => isActive ? `${styles.header__nav_link} ${styles.active}` : styles.header__nav_link}
              >
                Оформить заказ
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/orders"
                className={({ isActive }) => isActive ? `${styles.header__nav_link} ${styles.active}` : styles.header__nav_link}
              >
                Заказы
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contacts"
                className={({ isActive }) => isActive ? `${styles.header__nav_link} ${styles.active}` : styles.header__nav_link}
              >
                Контакты
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
