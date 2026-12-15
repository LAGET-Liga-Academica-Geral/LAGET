import { recruitment } from '@/data/content';

const messages = recruitment.validation;

export interface RecruitmentData {
  name: string;
  email: string;
  whatsapp: string;
  course: string;
  nucleus: string;
}

export type FormErrors = Partial<Record<keyof RecruitmentData, string>>;

export const emptyForm: RecruitmentData = { name: '', email: '', whatsapp: '', course: '', nucleus: '' };

/** Formata o número como (71) 91234-5678 enquanto a pessoa digita. */
export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function validateField(field: keyof RecruitmentData, value: string): string | undefined {
  const v = value.trim();
  switch (field) {
    case 'name':
      if (!v) return messages.nameRequired;
      if (v.split(/\s+/).length < 2) return messages.nameFull;
      return;
    case 'email':
      if (!v) return messages.emailRequired;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return messages.emailInvalid;
      return;
    case 'whatsapp': {
      const digits = v.replace(/\D/g, '');
      if (!digits) return messages.whatsappRequired;
      if (digits.length < 10) return messages.whatsappIncomplete;
      return;
    }
    case 'course':
      if (!v) return messages.courseRequired;
      return;
    case 'nucleus':
      if (!v) return messages.nucleusRequired;
      return;
  }
}

export function validateForm(data: RecruitmentData): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(data) as (keyof RecruitmentData)[]).forEach((field) => {
    const error = validateField(field, data[field]);
    if (error) errors[field] = error;
  });
  return errors;
}
