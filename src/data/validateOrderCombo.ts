import type { Selection } from '../hooks/useLunchOrder';

export function validateOrderCombo(selected: Selection): string | null {
  const hasSoup = Boolean(selected.soup);
  const hasMain = Boolean(selected.main);
  const hasSalad = Boolean(selected.salad);
  const hasDrink = Boolean(selected.drink);
  const hasDessert = Boolean(selected.dessert);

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
}
