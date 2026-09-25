import React from 'react';
import styles from './ComboBlock.module.scss';

export const ComboBlock: React.FC = () => {
  return (
    <section className={styles.comboSection}>
      <h2 className={styles.comboTitle}>Доступные для заказа комбо</h2>

      <div className={styles.comboGrid}>
        {/* Комбо 1 */}
        <div className={styles.comboCard}>
          <div className={styles.comboIcons}>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🍲</span>
              <span className={styles.iconLabel}>Суп</span>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🍳</span>
              <span className={styles.iconLabel}>Главное блюдо</span>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🥗</span>
              <span className={styles.iconLabel}>Салат</span>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🧃</span>
              <span className={styles.iconLabel}>Напиток</span>
            </div>
          </div>
        </div>

        {/* Комбо 2 */}
        <div className={styles.comboCard}>
          <div className={styles.comboIcons}>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🍲</span>
              <span className={styles.iconLabel}>Суп</span>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🍳</span>
              <span className={styles.iconLabel}>Главное блюдо</span>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🧃</span>
              <span className={styles.iconLabel}>Напиток</span>
            </div>
          </div>
        </div>

        {/* Комбо 3 */}
        <div className={styles.comboCard}>
          <div className={styles.comboIcons}>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🍲</span>
              <span className={styles.iconLabel}>Суп</span>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🥗</span>
              <span className={styles.iconLabel}>Салат</span>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🧃</span>
              <span className={styles.iconLabel}>Напиток</span>
            </div>
          </div>
        </div>

        {/* Комбо 4 */}
        <div className={styles.comboCard}>
          <div className={styles.comboIcons}>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🍳</span>
              <span className={styles.iconLabel}>Главное блюдо</span>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🥗</span>
              <span className={styles.iconLabel}>Салат</span>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🧃</span>
              <span className={styles.iconLabel}>Напиток</span>
            </div>
          </div>
        </div>

        {/* Комбо 5 */}
        <div className={styles.comboCard}>
          <div className={styles.comboIcons}>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🍳</span>
              <span className={styles.iconLabel}>Главное блюдо</span>
            </div>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🧃</span>
              <span className={styles.iconLabel}>Напиток</span>
            </div>
          </div>
        </div>

        {/* Десерт */}
        <div className={styles.comboCard}>
          <div className={styles.comboIcons}>
            <div className={styles.iconItem}>
              <span className={styles.iconEmoji}>🍰</span>
              <span className={styles.iconLabel}>Десерт</span>
              <span className={styles.iconSubtext}>(Можно добавить к любому заказу)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};