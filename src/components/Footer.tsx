import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__container}>
        <p className={styles.footer__contact}>Позвонить нам: +7-000-000-000</p>
      </div>
    </footer>
  );
}