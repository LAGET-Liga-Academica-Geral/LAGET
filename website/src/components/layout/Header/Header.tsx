import { useEffect, useState } from 'react';
import logo from '@/assets/logos/logo-horizontal-color.svg';
import { navLinks, navigation, organization } from '@/data/content';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useScrolled } from '@/hooks/useScrolled';
import { Button } from '@/components/ui';
import { MenuToggle } from '../MenuToggle/MenuToggle';
import { MobileMenu } from '../MobileMenu/MobileMenu';
import styles from './Header.module.css';

const MOBILE_QUERY = '(max-width: 960px)';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const scrolled = useScrolled();

  // Fecha o menu ao voltar para o layout desktop.
  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  // Trava a rolagem do fundo e permite fechar com Esc.
  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`${styles.header} ${scrolled || menuOpen ? styles.raised : ''}`}>
      <div className={styles.inner}>
        <a href="#sobre" className={styles.brand} onClick={closeMenu}>
          <img src={logo} alt={organization.logoAlt} width={133} height={48} />
        </a>

        <nav className={styles.nav} aria-label={navigation.primaryLabel}>
          <ul className={styles.links}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.link}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href="#participar">{navigation.participateCta}</Button>
        </nav>

        <MenuToggle open={menuOpen} onToggle={() => setMenuOpen((v) => !v)} controls="mobile-menu" />
      </div>

      <MobileMenu id="mobile-menu" open={menuOpen} links={navLinks} onNavigate={closeMenu} />
    </header>
  );
}
