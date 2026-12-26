import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Dish } from '../data/dishes';
import { validateOrderCombo } from '../data/validateOrderCombo';
import { useLunchOrder } from '../hooks/useLunchOrder';
import { ComboBlock } from '../components/ComboBlock';
import { DishCard } from '../components/DishCard';
import styles from './LunchPage.module.scss';

const FILTERS = {
  soup: [
    { kind: 'fish', label: 'рыбный' },
    { kind: 'meat', label: 'мясной' },
    { kind: 'veg', label: 'вегетарианский' }
  ],
  main: [
    { kind: 'fish', label: 'рыбное' },
    { kind: 'meat', label: 'мясное' },
    { kind: 'veg', label: 'вегетарианское' }
  ],
  salad: [
    { kind: 'fish', label: 'рыбный' },
    { kind: 'meat', label: 'мясной' },
    { kind: 'veg', label: 'вегетарианский' }
  ],
  drink: [
    { kind: 'cold', label: 'холодный' },
    { kind: 'hot', label: 'горячий' }
  ],
  dessert: [
    { kind: 'small', label: 'маленькая порция' },
    { kind: 'medium', label: 'средняя порция' },
    { kind: 'large', label: 'большая порция' }
  ]
};

export default function LunchPage() {
  const { dishes, loadStatus, retryLoad, selected, selectedDishes, totalPrice, selectDish } = useLunchOrder();
  const [soupFilter, setSoupFilter] = useState<string | null>(null);
  const [mainFilter, setMainFilter] = useState<string | null>(null);
  const [saladFilter, setSaladFilter] = useState<string | null>(null);
  const [drinkFilter, setDrinkFilter] = useState<string | null>(null);
  const [dessertFilter, setDessertFilter] = useState<string | null>(null);

  const toggleFilter = (current: string | null, setFn: (v: string | null) => void, val: string) => {
    setFn(current === val ? null : val);
  };

  const filterAndSort = (category: Dish['category'], activeKind: string | null) => {
    return dishes
      .filter(d => d.category === category)
      .filter(d => (activeKind ? d.kind === activeKind : true))
      .sort((a, b) => a.name.localeCompare(b.name, 'ru'));
  };

  const soups = filterAndSort('soup', soupFilter);
  const mains = filterAndSort('main', mainFilter);
  const salads = filterAndSort('salad', saladFilter);
  const drinks = filterAndSort('drink', drinkFilter);
  const desserts = filterAndSort('dessert', dessertFilter);

  const renderDishCard = (dish: Dish) => (
    <DishCard
      key={dish.id}
      dish={dish}
      selected={selected[dish.category]?.id === dish.id}
      selectable
      actionLabel={selected[dish.category]?.id === dish.id ? 'Выбрано' : 'Добавить'}
      onAction={() => selectDish(dish)}
    />
  );

  const renderFilterButtons = (
    filterList: { kind: string; label: string }[], 
    activeKind: string | null, 
    setFilterFn: (val: string | null) => void
  ) => (
    <div className={styles.filterButtons}>
      {filterList.map(item => (
        <button
          key={item.kind}
          type="button"
          data-kind={item.kind}
          className={`${styles.filterBtn} ${activeKind === item.kind ? styles.filterBtnActive : ''}`}
          onClick={() => toggleFilter(activeKind, setFilterFn, item.kind)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className={styles.pageContainer}>
      <main className={styles.lunchMenu}>
        
        {/* Блок вариантов ланча из ЛР6 */}
        <ComboBlock />
        {loadStatus && <div><p role="status">{loadStatus}</p>{loadStatus !== 'Загрузка меню…' && <button type="button" onClick={retryLoad}>Повторить загрузку</button>}</div>}

        {/* 1. СУПЫ */}
        <section className={styles.dishSection}>
          <h2 className={styles.dishSectionTitle}>Выберите суп</h2>
          {renderFilterButtons(FILTERS.soup, soupFilter, setSoupFilter)}
          <div className={styles.dishGrid}>{soups.map(renderDishCard)}</div>
        </section>

        {/* 2. ГЛАВНЫЕ БЛЮДА */}
        <section className={styles.dishSection}>
          <h2 className={styles.dishSectionTitle}>Выберите главное блюдо</h2>
          {renderFilterButtons(FILTERS.main, mainFilter, setMainFilter)}
          <div className={styles.dishGrid}>{mains.map(renderDishCard)}</div>
        </section>

        {/* 3. САЛАТЫ И СТАРТЕРЫ */}
        <section className={styles.dishSection}>
          <h2 className={styles.dishSectionTitle}>Выберите салат или стартер</h2>
          {renderFilterButtons(FILTERS.salad, saladFilter, setSaladFilter)}
          <div className={styles.dishGrid}>{salads.map(renderDishCard)}</div>
        </section>

        {/* 4. НАПИТКИ */}
        <section className={styles.dishSection}>
          <h2 className={styles.dishSectionTitle}>Выберите напиток</h2>
          {renderFilterButtons(FILTERS.drink, drinkFilter, setDrinkFilter)}
          <div className={styles.dishGrid}>{drinks.map(renderDishCard)}</div>
        </section>

        {/* 5. ДЕСЕРТЫ */}
        <section className={styles.dishSection}>
          <h2 className={styles.dishSectionTitle}>Выберите десерт</h2>
          {renderFilterButtons(FILTERS.dessert, dessertFilter, setDessertFilter)}
          <div className={styles.dishGrid}>{desserts.map(renderDishCard)}</div>
        </section>

      </main>

      {selectedDishes.length > 0 && (
        <aside className={styles.checkoutPanel} aria-label="Текущий заказ">
          <span>Стоимость заказа <strong>{totalPrice} ₽</strong></span>
          {validateOrderCombo(selected) ? (
            <span aria-disabled="true">Перейти к оформлению</span>
          ) : (
            <Link to="/checkout">Перейти к оформлению</Link>
          )}
        </aside>
      )}
    </div>
  );
}
