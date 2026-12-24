import { useSectionNavigation } from '../hooks/useSectionNavigation';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import CurriculumDropdown from './shared/CurriculumDropdown';

const NAV_ITEMS = [
  { id: 'sobre-mim', textKey: 'menu_about' },
  { id: 'portfolio', textKey: 'menu_projects' },
  { id: 'journey', textKey: 'menu_methodologies' },
  { id: 'skills', textKey: 'menu_skills' },
  { id: 'publicacao', textKey: 'menu_publicacao' },
  { id: 'form-section', textKey: 'menu_contact' }
];

export function ThemeSwitch({theme}) {
  const {language}=useTranslation();
  const label=language==='en' ? (theme.dark?'Light mode':'Dark mode') : (theme.dark?'Modo claro':'Modo escuro');
  return <button type="button" className="tone-switch" aria-label={label} title={label} onClick={theme.toggle}><i aria-hidden="true" className={theme.dark?'bi bi-sun':'bi bi-moon-stars'} /></button>;
}

const Header = ({theme, onCertificates}) => {
  const { t, toggleLanguage, language } = useTranslation();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [progress, setProgress] = useState(0);
  const [mobileNavActive, setMobileNavActive] = useState(false);

  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const pendingNav = useRef(null);

  const closeMenus = () => {
    setMobileNavActive(false);
  };

  const scrollToSection = useSectionNavigation();

  const handleNavClick = (event, id) => {
    event.preventDefault();

    pendingNav.current = { id, until: performance.now() + 3000 };
    setActiveSection(id);
    closeMenus();
    scrollToSection(id);
  };

  const handleLogoClick = () => {
    pendingNav.current = null;
    closeMenus();

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLanguageChange = () => {
    toggleLanguage();
  };

  useEffect(() => {
    const handleScroll = () => {
      const maximum = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maximum > 0 ? Math.min(100, Math.max(0, window.scrollY / maximum * 100)) : 0);
      const visible = window.scrollY > 24;
      setScrolled(visible);

      if (!visible) closeMenus();

      const anchor = (headerRef.current?.offsetHeight || 80) + 28;
      const bottom = maximum > 0 && window.scrollY >= maximum - 4;
      const pending = pendingNav.current;
      if (pending) {
        const target = document.getElementById(pending.id);
        const reached = target && Math.abs(target.getBoundingClientRect().top - anchor) <= 3;
        if (target && !reached && !(bottom && target.getBoundingClientRect().top >= anchor) && performance.now() < pending.until) return;
        pendingNav.current = null;
      }
      let current = '';
      for (const { id } of NAV_ITEMS) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= anchor + 6) current = id;
      }
      setActiveSection(bottom ? 'form-section' : current);
    };

    const interrupt = (event) => {
      if (event.type === 'keydown' && !['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)) return;
      if (pendingNav.current) {
        pendingNav.current = null;
        handleScroll();
      }
    };
    const inputs = ['wheel','touchmove','keydown'];
    inputs.forEach(type => window.addEventListener(type, interrupt, { passive: true }));
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      inputs.forEach(type => window.removeEventListener(type, interrupt));
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileNavActive) return;
    const outside = event => {
      if (!menuRef.current?.contains(event.target)) setMobileNavActive(false);
    };
    const escape = event => {
      if (event.key === 'Escape') {
        setMobileNavActive(false);
        menuButtonRef.current?.focus();
      }
    };
    const resize = () => {
      if (window.innerWidth > 1100) setMobileNavActive(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    window.addEventListener('resize', resize);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
      window.removeEventListener('resize', resize);
    };
  }, [mobileNavActive]);

  const renderNavItems = () =>
    NAV_ITEMS.map((item) => (
      <li key={item.id} className="nav-item">
        <a
          href={`#${item.id}`}
          className={`nav-link ${
            activeSection === item.id ? 'active' : ''
          }`}
          onClick={(event) => handleNavClick(event, item.id)}
          aria-current={
            activeSection === item.id ? 'location' : undefined
          }
        >
          <span data-translate={item.textKey}>
            {t(item.textKey)}
          </span>
        </a>
      </li>
    ));

  return (
    <>
      <header
        id="header"
        ref={headerRef}
        aria-hidden={!scrolled}
        className={`header ${scrolled ? 'scrolled' : ''}`}
      >
        <div className="header-shell">
          <button
            type="button"
            className="header-logo"
            onClick={handleLogoClick}
            aria-label={t('header_back_to_top')}
          >
            <span className="header-logo-name">
              Matheus Abib
            </span>

          </button>

          <nav
            id="navmenu"
            className="navmenu"
            aria-label={t('header_navigation')}
          >
            <ul className="nav-list">
              {renderNavItems()}
            </ul>
          </nav>

          <div className="header-actions">
            <ThemeSwitch theme={theme} />
            <CurriculumDropdown showDownloadIcon={false} openOnHover direction="down" visible={scrolled && !mobileNavActive} />

            <button
              type="button"
              className="btn-translate"
              onClick={handleLanguageChange}
              aria-label={t('btn_translate')}
              title={t('btn_translate')}
              data-language={language}
            >
              <i
                className="bi bi-translate"
                aria-hidden="true"
              ></i>

              <span data-translate="btn_translate">
                {t('btn_translate')}
              </span>
            </button>

            <div className="header-menu" ref={menuRef}>
              <button ref={menuButtonRef} type="button"
                className={`mobile-nav-toggle ${mobileNavActive ? 'active' : ''}`}
                onClick={() => setMobileNavActive(value => !value)}
                aria-label={t(mobileNavActive ? 'header_close_menu' : 'header_open_menu')}
                aria-expanded={mobileNavActive} aria-controls={mobileNavActive ? 'mobile-navigation' : undefined}>
                <i className={`bi ${mobileNavActive ? 'bi-x-lg' : 'bi-list'}`} aria-hidden="true" />
              </button>
              {mobileNavActive && (
                <nav id="mobile-navigation" className="header-menu-dropdown" aria-label={t('header_navigation')} data-lenis-prevent>
                  <span className="header-menu-label">{t('header_navigation')}</span>
                  <ul className="mobile-nav-list">{renderNavItems()}</ul>
                  <div className="header-menu-documents">
                    <span className="header-menu-label">{language === 'en' ? 'Documents' : 'Documentos'}</span>
                    <div className="header-menu-curriculum">
  <CurriculumDropdown showDownloadIcon={false} direction="down" openOnHover={false} />
</div>
                    <button type="button" className="header-menu-document" aria-haspopup="dialog" onClick={() => { menuButtonRef.current?.focus(); closeMenus(); onCertificates(); }}>
                      <i className="bi bi-award" aria-hidden="true" />
                      <span>{language === 'en' ? 'Certificates and diplomas' : 'Certificados e diplomas'}</span>
                      <i className="bi bi-chevron-right" aria-hidden="true" />
                    </button>
                  </div>
                </nav>
              )}
            </div>
          </div>
        </div>
      </header>
      <div className="flow-progress" role="progressbar" aria-label={t('reading_progress')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
        <i style={{clipPath:'inset(0 '+(100-progress)+'% 0 0)'}} />
      </div>

    </>
  );
};

export default Header;

