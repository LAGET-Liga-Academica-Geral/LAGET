import { nuclei, nucleiSection } from '@/data/content';
import { Container, Reveal, SectionHeader } from '@/components/ui';
import { NucleusCard } from './NucleusCard';
import styles from './Nuclei.module.css';

export function Nuclei() {
  return (
    <section id="nucleos" className={styles.section} aria-labelledby="nuclei-title">
      <Container>
        <Reveal>
          <SectionHeader {...nucleiSection} titleId="nuclei-title" />
        </Reveal>
        <div className={styles.grid}>
          {nuclei.map((nucleus, i) => (
            <Reveal key={nucleus.id} delay={(i % 2) * 100}>
              <NucleusCard nucleus={nucleus} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
