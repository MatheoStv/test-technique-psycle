import styles from '../../styles/Header.module.css';

const Header = ({ id }) => {
  return (
    <header className={styles.header}>
      <div className={styles.breadcrumb}>
        Données &gt; <span>Apprentissage #{id}</span>
      </div>
      <div className={styles.timer}>9:23:54</div>
    </header>
  );
};

export default Header;