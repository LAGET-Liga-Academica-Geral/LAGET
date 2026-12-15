import { projects, projectsSection } from '@/data/content';
import { Container, Reveal, SectionHeader } from '@/components/ui';
import { ProjectCard } from './ProjectCard';
import styles from './Projects.module.css';

export function Projects() {
  return (
    <section id="projetos" className={styles.section} aria-labelledby="projects-title">
      <Container>
        <Reveal>
          <SectionHeader {...projectsSection} titleId="projects-title" />
        </Reveal>
        <div className={styles.grid}>
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 100}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
