import type { Partner } from '@/types/content';
import { partnersSection } from '@/data/content';
import styles from './Partners.module.css';

export function PartnerCard({ partner }: { partner: Partner }) {
  const content = (
    <>
      <div className={styles.logoBox}>
        {partner.logo ? (
          <img src={partner.logo} alt={partner.name} loading="lazy" />
        ) : (
          <span className={styles.initials} aria-hidden="true">
            {partner.name.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>
      <p className={styles.name}>{partner.name}</p>
      {partner.category && <p className={styles.category}>{partner.category}</p>}
    </>
  );

  return partner.url ? (
    <a className={styles.card} href={partner.url} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <div className={styles.card}>{content}</div>
  );
}

/** Espaço reservado exibido enquanto não houver parceiros suficientes. */
export function PartnerPlaceholder() {
  return (
    <div className={`${styles.card} ${styles.placeholder}`} aria-hidden="true">
      <div className={styles.logoBox}>
        <span className={styles.plus}>+</span>
      </div>
      <p className={styles.name}>{partnersSection.placeholderLabel}</p>
    </div>
  );
}
