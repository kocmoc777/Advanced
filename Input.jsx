import styles from './Input.module.css';

export function Input({ isActive = true, ...props }) {
  return (
    <input
      className={isActive ? styles.active : undefined}
      {...props}
    />
  );
}