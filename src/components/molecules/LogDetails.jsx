import styles from '../../styles/LogDetails.module.css';

const LogDetails = () => (
  <div className={styles.wrapper}>
    <div className={styles.chartSection}>
      <p className={styles.title}>RÉSUMÉ DE L'APPRENTISSAGE</p>
        <div className={styles.chartContainer}>
          <div className={styles.yAxis}>
            <span>100%</span><span>80%</span><span>60%</span><span>40%</span><span>20%</span><span>0%</span>
          </div>
          <div className={styles.barsAndLabels}>
            <div className={styles.barsArea}>
              <div className={styles.barGroup}>
                <div className={styles.barFillBlue} style={{ height: '45%' }}></div>
              </div>
              <div className={styles.barGroup}>
                <div className={styles.barFillGrey} style={{ height: '58%' }}></div>
              </div>
              <div className={styles.barGroup}>
                <div className={styles.barFillGrey} style={{ height: '88%' }}></div>
              </div>
            </div>
            <div className={styles.barLabels}>
              <span>#1</span>
              <span>#2</span>
              <span>#3</span>
            </div>
          </div>
        </div>
    </div>
    <div className={styles.matrixSection}>
       <p className={styles.title} style={{textAlign: 'center'}}>Annotations</p>
       <div className={styles.matrixGrid}>
          <div className={styles.matrixHeader}>
            <span className={styles.badgeBlue}>ACIER</span>
            <span className={styles.badgeOrange}>AUTRE</span>
          </div>
          <div className={styles.matrixBody}>
            <div className={styles.verticalText}>Prédictions</div>
            <div className={styles.cells}>
              <div className={styles.cell}>15</div>
              <div className={styles.cell}>44</div>
              <div className={styles.cell}>86</div>
              <div className={styles.cell}>15</div>
            </div>
          </div>
          <div className={styles.matrixFooter}>Données : Test ▾</div>
       </div>
    </div>
    <div className={styles.recomSection}>
      <p className={styles.title}>RECOMMENDATIONS</p>
      <ul className={styles.recomList}>
        <li><strong>Les données de test sont à revoir :</strong> sur 160 données de test, 86 données bonnes ont été identifiées mauvaises par l'algorithme.</li>
        <li><strong>Les données d'entraînement sont à revoir :</strong> sur 100 données de test, 5 données bonnes ont été identifiées mauvaises par l'algorithme.</li>
      </ul>
    </div>
  </div>
);

export default LogDetails;