import type { Dish } from '../data/dishes';
import styles from '../pages/LunchPage.module.scss';

interface Props {
  dish: Dish;
  actionLabel: string;
  onAction: () => void;
  selected?: boolean;
  selectable?: boolean;
}

export function DishCard({ dish, actionLabel, onAction, selected, selectable }: Props) {
  return (
    <div
      className={`${styles.dishCard} ${selected ? styles.dishCardSelected : ''}`}
      data-dish={dish.keyword}
      onClick={selectable ? onAction : undefined}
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
              onAction();
            }}
          >
            {actionLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
