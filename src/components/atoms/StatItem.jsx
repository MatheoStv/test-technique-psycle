import styles from '../../styles/StatItem.module.css';

const StatItem = ({ label, value }) => (
  <div className={styles.container}>
    <span className={styles.label}>
      {label}
    </span>
    <span className={styles.value}>
      {value}
    </span>
  </div>
);

export default StatItem;