import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';
import styles from './Reveal.module.css';

interface RevealProps {
  children: ReactNode;
  /** Atraso em ms, útil para animar itens de uma grade em sequência. */
  delay?: number;
  as?: ElementType;
  className?: string;
}

/** Faz o conteúdo surgir suavemente quando entra na tela. */
export function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties;

  return (
    <Tag ref={ref} style={style} className={`${styles.reveal} ${inView ? styles.visible : ''} ${className}`}>
      {children}
    </Tag>
  );
}
