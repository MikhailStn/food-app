import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.scss';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          🍕 FoodDelivery
        </Link>
        <nav className={styles.nav}>
          <NavLink 
            to="/about" 
            className={({ isActive }) => (isActive ? styles.active : '')}
          >
            О нас
          </NavLink>
          <NavLink 
            to="/lunch" 
            className={({ isActive }) => (isActive ? styles.active : '')}
          >
            Собрать ланч
          </NavLink>
          <NavLink 
            to="/orders" 
            className={({ isActive }) => (isActive ? styles.active : '')}
          >
            Заказы
          </NavLink>
          <NavLink 
            to="/contacts" 
            className={({ isActive }) => (isActive ? styles.active : '')}
          >
            Контакты
          </NavLink>
        </nav>
      </div>
    </header>
  );
}