import type { Nucleus } from '@/types/content';
import styles from './Nuclei.module.css';

export function NucleusCard({ nucleus }: { nucleus: Nucleus }) {
  return (
    <article className={styles.card}>
      <span className={styles.number}>{nucleus.number}</span>
      <h3 className={styles.title}>{nucleus.title}</h3>
      <p className={styles.subtitle}>{nucleus.subtitle}</p>
      <p className={styles.description}>{nucleus.description}</p>
    </article>
  );
}
