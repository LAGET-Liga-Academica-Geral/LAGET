import type { Project } from '@/types/content';
import { projectsSection } from '@/data/content';
import { Tag } from '@/components/ui';
import styles from './Projects.module.css';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.description}>{project.description}</p>
      <ul className={styles.tags} aria-label={projectsSection.coursesLabel}>
        {project.courses.map((course) => (
          <li key={course}>
            <Tag>{course}</Tag>
          </li>
        ))}
      </ul>
    </article>
  );
}
