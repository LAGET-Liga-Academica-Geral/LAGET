import logo from '@/assets/logos/logo-horizontal-reverse.svg';
import { contact, footer, organization } from '@/data/content';
import { Container } from '@/components/ui';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <img src={logo} alt={organization.logoAlt} width={155} height={56} />
            <p className={styles.institution}>{organization.institution}</p>
          </div>

          <ul className={styles.contact}>
            <li>
              <span className={styles.label}>{footer.advisorLabel}</span>
              {contact.advisor}
            </li>
            <li>
              <span className={styles.label}>{footer.emailLabel}</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <span className={styles.label}>{footer.instagramLabel}</span>
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                {contact.instagram}
              </a>
            </li>
          </ul>
        </div>

        <p className={styles.copy}>
          © {year} {organization.name} · {footer.copyrightNote}
        </p>
      </Container>
    </footer>
  );
}
