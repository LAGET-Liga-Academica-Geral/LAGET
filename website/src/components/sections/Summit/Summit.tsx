import { summit } from '@/data/content';
import { Button, Container, Reveal, SectionHeader } from '@/components/ui';
import styles from './Summit.module.css';

export function Summit() {
  return (
    <section id="conferencia" className={styles.section} aria-labelledby="summit-title">
      <Container>
        <Reveal className={styles.inner}>
          <SectionHeader
            eyebrow={summit.eyebrow}
            title={summit.title}
            description={summit.description}
            tone="dark"
            titleId="summit-title"
          />
          <Button href={summit.cta.href} variant="light" className={styles.cta}>
            {summit.cta.label}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
