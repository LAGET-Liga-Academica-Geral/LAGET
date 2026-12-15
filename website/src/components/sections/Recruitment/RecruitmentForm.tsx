import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import { nuclei, recruitment } from '@/data/content';
import { Button } from '@/components/ui';
import { FormField } from './FormField';
import {
  emptyForm,
  formatPhone,
  validateField,
  validateForm,
  type FormErrors,
  type RecruitmentData,
} from './formValidation';
import styles from './Recruitment.module.css';

type Status = 'idle' | 'sending' | 'success';

/**
 * Formulário de interesse.
 * Por enquanto é só visual: valida os dados e mostra a confirmação, sem enviar.
 * Para integrar (Google Sheets, Formspree, API própria), implemente `submitInterest`.
 */
async function submitInterest(data: RecruitmentData) {
  // TODO: trocar pela integração real.
  console.info('Interesse recebido (não enviado):', data);
  await new Promise((resolve) => setTimeout(resolve, 700));
}

export function RecruitmentForm() {
  const [data, setData] = useState<RecruitmentData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = e.target.name as keyof RecruitmentData;
    const value = field === 'whatsapp' ? formatPhone(e.target.value) : e.target.value;
    setData((prev) => ({ ...prev, [field]: value }));
    // Ao corrigir um campo com erro, revalida na hora.
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = e.target.name as keyof RecruitmentData;
    if (!data[field]) return; // não acusa erro só por passar pelo campo
    setErrors((prev) => ({ ...prev, [field]: validateField(field, data[field]) }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateForm(data);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      document.getElementById(`recruit-${firstError}`)?.focus();
      return;
    }
    setStatus('sending');
    await submitInterest(data);
    setStatus('success');
    setData(emptyForm);
  };

  if (status === 'success') {
    return (
      <div className={styles.success} role="status">
        <span className={styles.successIcon} aria-hidden="true">
          ✓
        </span>
        <h3 className={styles.successTitle}>{recruitment.successTitle}</h3>
        <p>{recruitment.successMessage}</p>
        <Button type="button" onClick={() => setStatus('idle')}>
          {recruitment.successResetLabel}
        </Button>
      </div>
    );
  }

  const fieldProps = (field: keyof RecruitmentData) => ({
    id: `recruit-${field}`,
    name: field,
    value: data[field],
    onChange: handleChange,
    onBlur: handleBlur,
    className: styles.input,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `recruit-${field}-error` : undefined,
  });

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <FormField id="recruit-name" label={recruitment.fields.name.label} error={errors.name}>
        <input
          {...fieldProps('name')}
          type="text"
          autoComplete="name"
          placeholder={recruitment.fields.name.placeholder}
        />
      </FormField>

      <div className={styles.row}>
        <FormField id="recruit-email" label={recruitment.fields.email.label} error={errors.email}>
          <input
            {...fieldProps('email')}
            type="email"
            autoComplete="email"
            placeholder={recruitment.fields.email.placeholder}
          />
        </FormField>
        <FormField id="recruit-whatsapp" label={recruitment.fields.whatsapp.label} error={errors.whatsapp}>
          <input
            {...fieldProps('whatsapp')}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder={recruitment.fields.whatsapp.placeholder}
          />
        </FormField>
      </div>

      <FormField id="recruit-course" label={recruitment.fields.course.label} error={errors.course}>
        <input
          {...fieldProps('course')}
          type="text"
          placeholder={recruitment.fields.course.placeholder}
        />
      </FormField>

      <FormField id="recruit-nucleus" label={recruitment.fields.nucleus.label} error={errors.nucleus}>
        <select {...fieldProps('nucleus')} required className={`${styles.input} ${styles.select}`}>
          <option value="" disabled>
            {recruitment.fields.nucleus.emptyOption}
          </option>
          {nuclei.map((n) => (
            <option key={n.id} value={n.title}>
              {n.title}
            </option>
          ))}
          <option value={recruitment.fields.nucleus.unsureOption}>
            {recruitment.fields.nucleus.unsureOption}
          </option>
        </select>
      </FormField>

      <Button type="submit" fullWidth disabled={status === 'sending'} className={styles.submit}>
        {status === 'sending' ? recruitment.submittingLabel : recruitment.submitLabel}
      </Button>
    </form>
  );
}
