import { useState, useMemo } from 'react';
import { DISHES, type Dish } from '../data/dishes';
import { ComboBlock } from '../components/ComboBlock';
import { Modal } from '../components/Modal';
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
  const [selectedSoup, setSelectedSoup] = useState<Dish | null>(null);
  const [selectedMain, setSelectedMain] = useState<Dish | null>(null);
  const [selectedSalad, setSelectedSalad] = useState<Dish | null>(null);
  const [selectedDrink, setSelectedDrink] = useState<Dish | null>(null);
  const [selectedDessert, setSelectedDessert] = useState<Dish | null>(null);

  const [soupFilter, setSoupFilter] = useState<string | null>(null);
  const [mainFilter, setMainFilter] = useState<string | null>(null);
  const [saladFilter, setSaladFilter] = useState<string | null>(null);
  const [drinkFilter, setDrinkFilter] = useState<string | null>(null);
  const [dessertFilter, setDessertFilter] = useState<string | null>(null);

  // Состояние для сообщения в модальном окне
  const [modalMessage, setModalMessage] = useState<string | null>(null);

  const toggleFilter = (current: string | null, setFn: (v: string | null) => void, val: string) => {
    setFn(current === val ? null : val);
  };

  const filterAndSort = (category: Dish['category'], activeKind: string | null) => {
    return DISHES
      .filter(d => d.category === category)
      .filter(d => (activeKind ? d.kind === activeKind : true))
      .sort((a, b) => a.name.localeCompare(b.name, 'ru'));
  };

  const soups = useMemo(() => filterAndSort('soup', soupFilter), [soupFilter]);
  const mains = useMemo(() => filterAndSort('main', mainFilter), [mainFilter]);
  const salads = useMemo(() => filterAndSort('salad', saladFilter), [saladFilter]);
  const drinks = useMemo(() => filterAndSort('drink', drinkFilter), [drinkFilter]);
  const desserts = useMemo(() => filterAndSort('dessert', dessertFilter), [dessertFilter]);

  const handleSelectDish = (dish: Dish) => {
    if (dish.category === 'soup') setSelectedSoup(dish);
    if (dish.category === 'main') setSelectedMain(dish);
    if (dish.category === 'salad') setSelectedSalad(dish);
    if (dish.category === 'drink') setSelectedDrink(dish);
    if (dish.category === 'dessert') setSelectedDessert(dish);
  };

  const handleReset = () => {
    setSelectedSoup(null);
    setSelectedMain(null);
    setSelectedSalad(null);
    setSelectedDrink(null);
    setSelectedDessert(null);
  };

  // Валидация комбо согласно ТЗ 6-й лабораторной работы
  const validateOrderCombo = (): string | null => {
    const hasSoup = Boolean(selectedSoup);
    const hasMain = Boolean(selectedMain);
    const hasSalad = Boolean(selectedSalad);
    const hasDrink = Boolean(selectedDrink);
    const hasDessert = Boolean(selectedDessert);

    // 1. Ничего не выбрано
    if (!hasSoup && !hasMain && !hasSalad && !hasDrink && !hasDessert) {
      return 'Ничего не выбрано. Выберите блюда для заказа';
    }

    // 2. Выбраны блюда, но не выбран напиток
    if ((hasSoup || hasMain || hasSalad) && !hasDrink) {
      return 'Выберите напиток';
    }

    // 3. Выбран суп, но нет главного блюда и салата
    if (hasSoup && !hasMain && !hasSalad) {
      return 'Выберите главное блюдо/салат/стартер';
    }

    // 4. Выбран салат, но нет супа и главного блюда
    if (hasSalad && !hasSoup && !hasMain) {
      return 'Выберите суп или главное блюдо';
    }

    // 5. Выбран только напиток или десерт
    if (!hasSoup && !hasMain && !hasSalad && (hasDrink || hasDessert)) {
      return 'Выберите главное блюдо';
    }

    return null; // Заказ валиден!
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const errorMsg = validateOrderCombo();

    if (errorMsg) {
      e.preventDefault(); // Останавливаем отправку формы
      setModalMessage(errorMsg); // Показываем модалку с ошибкой
    }
  };

  const hasSelection = Boolean(selectedSoup || selectedMain || selectedSalad || selectedDrink || selectedDessert);
  const totalPrice = 
    (selectedSoup?.price || 0) + 
    (selectedMain?.price || 0) + 
    (selectedSalad?.price || 0) + 
    (selectedDrink?.price || 0) + 
    (selectedDessert?.price || 0);

  const renderDishCard = (dish: Dish) => {
    const isSelected = 
      selectedSoup?.keyword === dish.keyword ||
      selectedMain?.keyword === dish.keyword ||
      selectedSalad?.keyword === dish.keyword ||
      selectedDrink?.keyword === dish.keyword ||
      selectedDessert?.keyword === dish.keyword;

    return (
      <div 
        key={dish.keyword} 
        className={`${styles.dishCard} ${isSelected ? styles.dishCardSelected : ''}`}
        data-dish={dish.keyword}
        onClick={() => handleSelectDish(dish)}
      >
        <img src={dish.image} alt={dish.name} className={styles.dishCardImage} />
        <div className={styles.dishCardContent}>
          <p className={styles.dishCardPrice}>{dish.price} ₽</p>
          <p className={styles.dishCardName}>{dish.name}</p>
          <div className={styles.dishCardFooter}>
            <p className={styles.dishCardWeight}>{dish.count}</p>
            <button 
              type="button" 
              className={styles.addButton}
              onClick={(e) => {
                e.stopPropagation();
                handleSelectDish(dish);
              }}
            >
              {isSelected ? 'Выбрано' : 'Добавить'}
            </button>
          </div>
        </div>
      </div>
    );
  };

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

      {/* ФОРМА ЗАКАЗА */}
      <section className={styles.orderSection} id="order">
        <h2 className={styles.orderSectionTitle}>Сделать заказ</h2>

        <form 
          className={styles.orderForm} 
          action="https://httpbin.org/post" 
          method="POST" 
          onSubmit={handleSubmit}
          onReset={handleReset}
        >
          <input type="hidden" name="soup" value={selectedSoup?.keyword || ''} />
          <input type="hidden" name="main_dish" value={selectedMain?.keyword || ''} />
          <input type="hidden" name="salad" value={selectedSalad?.keyword || ''} />
          <input type="hidden" name="drink" value={selectedDrink?.keyword || ''} />
          <input type="hidden" name="dessert" value={selectedDessert?.keyword || ''} />

          <div className={styles.orderFormGrid}>
            <div className={styles.orderFormFieldset}>
              <h3 className={styles.orderFormLegend}>Ваш заказ</h3>

              {!hasSelection ? (
                <p className={styles.emptyOrderText}>Ничего не выбрано</p>
              ) : (
                <div className={styles.selectedDishesBlock}>
                  <div className={styles.orderCategoryItem}>
                    <h4>Суп</h4>
                    <p>{selectedSoup ? `${selectedSoup.name} ${selectedSoup.price}₽` : 'Суп не выбран'}</p>
                  </div>

                  <div className={styles.orderCategoryItem}>
                    <h4>Главное блюдо</h4>
                    <p>{selectedMain ? `${selectedMain.name} ${selectedMain.price}₽` : 'Главное блюдо не выбрано'}</p>
                  </div>

                  <div className={styles.orderCategoryItem}>
                    <h4>Салат/стартер</h4>
                    <p>{selectedSalad ? `${selectedSalad.name} ${selectedSalad.price}₽` : 'Салат или стартер не выбран'}</p>
                  </div>

                  <div className={styles.orderCategoryItem}>
                    <h4>Напиток</h4>
                    <p>{selectedDrink ? `${selectedDrink.name} ${selectedDrink.price}₽` : 'Напиток не выбран'}</p>
                  </div>

                  <div className={styles.orderCategoryItem}>
                    <h4>Десерт</h4>
                    <p>{selectedDessert ? `${selectedDessert.name} ${selectedDessert.price}₽` : 'Десерт не выбран'}</p>
                  </div>

                  <div className={styles.orderTotalItem}>
                    <h4>Стоимость заказа</h4>
                    <p>{totalPrice}₽</p>
                  </div>
                </div>
              )}

              <div className={styles.orderFormField} style={{ marginTop: '16px' }}>
                <label className={styles.orderFormLabel} htmlFor="comment-textarea">Комментарии к заказу</label>
                <textarea className={styles.orderFormTextarea} id="comment-textarea" name="comment" rows={5} />
              </div>
            </div>

            <fieldset className={styles.orderFormFieldset}>
              <legend className={styles.orderFormLegend}>Ваши данные</legend>

              <div className={styles.orderFormField}>
                <label className={styles.orderFormLabel} htmlFor="customer-name">Имя</label>
                <input className={styles.orderFormInput} type="text" id="customer-name" name="name" required />
              </div>

              <div className={styles.orderFormField}>
                <label className={styles.orderFormLabel} htmlFor="customer-email">Email</label>
                <input className={styles.orderFormInput} type="email" id="customer-email" name="email" required />
              </div>

              <div className={`${styles.orderFormField} ${styles.orderFormFieldCheckbox}`}>
                <label className={styles.orderFormCheckboxLabel}>
                  <input type="checkbox" name="subscribe" value="yes" defaultChecked />
                  Получать информацию о скидках и акциях
                </label>
              </div>

              <div className={styles.orderFormField}>
                <label className={styles.orderFormLabel} htmlFor="customer-phone">Номер телефона</label>
                <input className={styles.orderFormInput} type="tel" id="customer-phone" name="phone" required />
              </div>

              <div className={styles.orderFormField}>
                <label className={styles.orderFormLabel} htmlFor="customer-address">Адрес доставки</label>
                <input className={styles.orderFormInput} type="text" id="customer-address" name="address" required />
                <span className={styles.orderFormHint}>Доставка осуществляется только по Москве</span>
              </div>

              <div className={styles.orderFormField}>
                <span className={styles.orderFormLabel}>Время доставки:</span>
                <label className={styles.orderFormRadioLabel}>
                  <input type="radio" name="delivery_type" value="asap" defaultChecked required />
                  Как можно скорее
                </label>
                <label className={styles.orderFormRadioLabel}>
                  <input type="radio" name="delivery_type" value="by_time" required />
                  К указанному времени
                </label>
              </div>

              <div className={styles.orderFormField}>
                <label className={styles.orderFormLabel} htmlFor="delivery-time">Укажите время доставки</label>
                <input className={styles.orderFormInput} type="time" id="delivery-time" name="delivery_time" min="07:00" max="23:00" step={300} />
                <span className={styles.orderFormHint}>Доступное время доставки с 7:00 до 23:00</span>
              </div>

              <div className={styles.orderFormButtons}>
                <button className={`${styles.orderFormBtn} ${styles.orderFormBtnReset}`} type="reset">Сбросить</button>
                <button className={`${styles.orderFormBtn} ${styles.orderFormBtnSubmit}`} type="submit">Отправить</button>
              </div>
            </fieldset>
          </div>
        </form>
      </section>

      {/* Модальное окно из ЛР6 */}
      <Modal 
        isOpen={Boolean(modalMessage)} 
        message={modalMessage || ''} 
        onClose={() => setModalMessage(null)} 
      />
    </div>
  );
}