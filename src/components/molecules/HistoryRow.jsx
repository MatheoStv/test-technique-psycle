import styles from '../../styles/HistoryRow.module.css';

const HistoryRow = ({ id, percent, date, isActive, onClick }) => (
  <button 
    className={`${styles.row} ${isActive ? styles.active : ''}`} 
    onClick={onClick}
  >
    <div className={styles.leftSection}>
      <span className={styles.id}>#{id}</span>
      <span className={styles.percent}>{percent}%</span>
    </div>
    <span className={styles.date}>{date}</span>
  </button>
);

export default HistoryRow;