
import styles from '../../styles/ProgressBar.module.css';

const ProgressBar = ({ progress }) => (
  <div className={styles.container}>
    <span className={styles.text}>{progress}%</span>
    <div className={styles.track}>
      <div
        className={styles.fill}
        style={{
          '--progress-width': `${progress}%`
        }}
      ></div>
    </div>
  </div>
);
export default ProgressBar;