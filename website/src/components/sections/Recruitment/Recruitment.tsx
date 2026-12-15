import { recruitment } from '@/data/content';
import { Container, Reveal, SectionHeader } from '@/components/ui';
import { RecruitmentForm } from './RecruitmentForm';
import styles from './Recruitment.module.css';

export function Recruitment() {
  return (
    <section id="participar" className={styles.section} aria-labelledby="recruitment-title">
      <Container className={styles.inner}>
        <Reveal>
          <SectionHeader
            eyebrow={recruitment.eyebrow}
            title={recruitment.title}
            description={recruitment.description}
            titleId="recruitment-title"
          />
        </Reveal>
        <Reveal delay={120} className={styles.formCard}>
          <RecruitmentForm />
        </Reveal>
      </Container>
    </section>
  );
}
