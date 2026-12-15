import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Use "dark" em seções com fundo escuro ou cobalto. */
  tone?: 'default' | 'dark';
  titleId?: string;
}

export function SectionHeader({ eyebrow, title, description, tone = 'default', titleId }: SectionHeaderProps) {
  return (
    <header className={`${styles.header} ${tone === 'dark' ? styles.dark : ''}`}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.title} id={titleId}>
        {title}
      </h2>
      {description && <p className={styles.description}>{description}</p>}
    </header>
  );
}
