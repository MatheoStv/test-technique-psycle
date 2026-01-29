
import AnalysisCard from './molecules/AnalysisCard';
import styles from '../styles/ImageGrid.module.css';

const ImageGrid = ({ data }) => {
  return (
    <div className={styles.imageGrid}>
      {data.map(item => (
        <AnalysisCard
          key={item.id}
          label={item.label}
          date={item.date}
          imageUrl={item.imageUrl || item.url}
        />
      ))}
    </div>
  );
};

export default ImageGrid;