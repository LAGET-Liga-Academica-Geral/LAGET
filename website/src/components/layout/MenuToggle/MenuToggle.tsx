import { navigation } from '@/data/content';
import styles from './MenuToggle.module.css';

interface MenuToggleProps {
  open: boolean;
  onToggle: () => void;
  controls: string;
}

/** Botão hambúrguer que se transforma em "X" quando o menu está aberto. */
export function MenuToggle({ open, onToggle, controls }: MenuToggleProps) {
  return (
    <button
      type="button"
      className={`${styles.toggle} ${open ? styles.open : ''}`}
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? navigation.closeMenuLabel : navigation.openMenuLabel}
      onClick={onToggle}
    >
      <span className={styles.bar} />
      <span className={styles.bar} />
      <span className={styles.bar} />
    </button>
  );
}
