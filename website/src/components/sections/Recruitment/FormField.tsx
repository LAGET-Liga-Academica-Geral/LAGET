import type { ReactNode } from 'react';
import styles from './Recruitment.module.css';

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}

/** Rótulo + campo + mensagem de erro, com os atributos de acessibilidade. */
export function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className={`${styles.field} ${error ? styles.hasError : ''}`}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
