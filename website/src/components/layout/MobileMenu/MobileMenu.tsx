import type { NavLink } from '@/types/content';
import { navigation } from '@/data/content';
import { Button } from '@/components/ui';
import styles from './MobileMenu.module.css';

interface MobileMenuProps {
  id: string;
  open: boolean;
  links: NavLink[];
  onNavigate: () => void;
}

export function MobileMenu({ id, open, links, onNavigate }: MobileMenuProps) {
  return (
    <div id={id} className={`${styles.panel} ${open ? styles.open : ''}`} aria-hidden={!open} inert={!open}>
      <nav aria-label={navigation.mobileLabel}>
        <ul className={styles.list}>
          {links.map((link, i) => (
            <li key={link.href} style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}>
              <a href={link.href} className={styles.link} onClick={onNavigate}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <Button href="#participar" fullWidth onClick={onNavigate} className={styles.cta}>
          {navigation.participateCta}
        </Button>
      </nav>
    </div>
  );
}
