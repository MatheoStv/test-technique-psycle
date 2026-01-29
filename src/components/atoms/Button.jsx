import styles from '../../styles/Button.module.css';

const Button = ({ children, onClick }) => (
  <button 
    onClick={onClick}
    className={styles.button}
  >
    {children}
  </button>
);

export default Button;