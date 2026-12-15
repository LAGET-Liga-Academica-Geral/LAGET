import { contact, partners, partnersSection } from '@/data/content';
import { Button, Container, Reveal, SectionHeader } from '@/components/ui';
import { PartnerCard, PartnerPlaceholder } from './PartnerCard';
import styles from './Partners.module.css';

/** Quantidade mínima de cartões na grade (completa com espaços reservados). */
const MIN_SLOTS = 4;

export function Partners() {
  const placeholders = Math.max(0, MIN_SLOTS - partners.length);
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(partnersSection.ctaSubject)}`;

  return (
    <section id="parceiros" className={styles.section} aria-labelledby="partners-title">
      <Container>
        <Reveal>
          <SectionHeader {...partnersSection} titleId="partners-title" />
        </Reveal>

        {partners.length === 0 && (
          <Reveal>
            <p className={styles.empty}>{partnersSection.emptyMessage}</p>
          </Reveal>
        )}

        <div className={styles.grid}>
          {partners.map((partner, i) => (
            <Reveal key={partner.name} delay={(i % 4) * 80}>
              <PartnerCard partner={partner} />
            </Reveal>
          ))}
          {Array.from({ length: placeholders }, (_, i) => (
            <Reveal key={`placeholder-${i}`} delay={((partners.length + i) % 4) * 80}>
              <PartnerPlaceholder />
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.cta}>
          <div>
            <h3 className={styles.ctaTitle}>{partnersSection.ctaTitle}</h3>
            <p className={styles.ctaText}>{partnersSection.ctaDescription}</p>
          </div>
          <Button href={mailto}>{partnersSection.ctaLabel}</Button>
        </Reveal>
      </Container>
    </section>
  );
}
