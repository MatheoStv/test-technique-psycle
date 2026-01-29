import styles from '../../styles/AnalysisCard.module.css';

/**
 * @param {string} label 
 * @param {string} date
 * @param {string} imageUrl 
 */

const AnalysisCard = ({ label, date, imageUrl }) => {
  let displayDate = date;
  if (typeof date === 'number') {
    displayDate = new Date(date).toLocaleString();
  } else if (!isNaN(Number(date)) && date.trim() !== '') {
    displayDate = new Date(Number(date)).toLocaleString();
  }
  return (
    <div className={styles.cardContainer}>
      <div className={styles.imageWrapper}>
        <img 
          src={imageUrl} 
          alt={label} 
          className={styles.image} 
        />
      </div>
      <div className={styles.footer}>
        <span className={styles.label}>{label}</span>
        <span className={styles.timestamp}>{displayDate}</span>
      </div>
    </div>
  );
};

export default AnalysisCard;