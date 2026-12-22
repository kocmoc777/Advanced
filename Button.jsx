import styles from './Button.module.css';

export function Button({ isActive = true, children = 'My Button' }) {
  return (
    <button className={isActive ? styles.active : undefined}>
      {children}
    </button>
  );
}