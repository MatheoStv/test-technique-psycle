import Button from '../atoms/Button';
import StatItem from '../atoms/StatItem';
import HistoryRow from '../molecules/HistoryRow';
import styles from '../../styles/StatsSidebar.module.css';

const StatsSidebar = ({ activeId, stats, history, onSelect }) => (
  <aside className={styles.sidebar}>
    <div className={styles.topContent}>
      <p className={styles.labelTitle}>STATISTIQUES</p>
      <h2 className={styles.mainTitle}>Détection d'acier</h2>

      <div className={styles.statsGrid}>
        <StatItem label="ACIER (TOTAL)" value={stats.acier} />
        <StatItem label="AUTRE (TOTAL)" value={stats.autre} />
      </div>

      <div className={styles.historySection}>
        <p className={styles.labelTitle}>APPRENTISSAGES</p>
        {history.map(item => (
          <HistoryRow 
            key={item.id}
            {...item}
            isActive={activeId === item.id}
            onClick={() => onSelect(item.id)}
          />
        ))}
      </div>
    </div>

    <Button onClick={() => console.log("Start")}>
      Lancer un apprentissage
    </Button>
  </aside>
);

export default StatsSidebar;