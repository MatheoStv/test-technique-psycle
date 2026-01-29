import { useState } from 'react';
import styles from '../../styles/FilterToggle.module.css';

const FilterToggle = () => {
  const [activeFilter, setActiveFilter] = useState('ACIER');

  return (
    <div className={styles.container}>
      <button 
        className={`${styles.button} ${activeFilter === 'ACIER' ? styles.active : ''}`}
        onClick={() => setActiveFilter('ACIER')}
      >
        ACIER
      </button>
      <button 
        className={`${styles.button} ${activeFilter === 'AUTRE' ? styles.active : ''}`}
        onClick={() => setActiveFilter('AUTRE')}
      >
        AUTRE
      </button>
    </div>
  );
};

export default FilterToggle;