import symbol from '@/assets/logos/symbol-reverse.svg';
import { hero } from '@/data/content';
import { Button, Container, Reveal } from '@/components/ui';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="sobre" className={styles.hero} aria-labelledby="hero-title">
      <Container className={styles.inner}>
        <Reveal className={styles.content}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="hero-title" className={styles.title}>
            {hero.title}
          </h1>
          <p className={styles.description}>{hero.description}</p>
          <div className={styles.actions}>
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="outline-light">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={150} className={styles.visual}>
          <img src={symbol} alt="" width={256} height={256} />
        </Reveal>
      </Container>
    </section>
  );
}
