import { useSectionNavigation } from '../hooks/useSectionNavigation';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import CurriculumDropdown, { CURRICULA } from './shared/CurriculumDropdown';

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

const Header = ({theme}) => {
  const { t, toggleLanguage, language } = useTranslation();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [progress, setProgress] = useState(0);
  const [mobileNavActive, setMobileNavActive] = useState(false);

  const headerRef = useRef(null);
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
    document.body.classList.toggle(
      'mobile-nav-active',
      mobileNavActive
    );

    return () => {
      document.body.classList.remove('mobile-nav-active');
    };
  }, [mobileNavActive]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        closeMenus();
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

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
            <CurriculumDropdown openOnHover direction="down" visible={scrolled && !mobileNavActive} />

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

            <button
              type="button"
              className={`mobile-nav-toggle ${
                mobileNavActive ? 'active' : ''
              }`}
              onClick={() =>
                setMobileNavActive((previous) => !previous)
              }
              aria-label={
                mobileNavActive
                  ? t('header_close_menu')
                  : t('header_open_menu')
              }
              aria-expanded={mobileNavActive}
              aria-controls="mobile-navigation"
            >
              <i
                className={`bi ${
                  mobileNavActive ? 'bi-x-lg' : 'bi-list'
                }`}
                aria-hidden="true"
              ></i>
            </button>
          </div>
        </div>
      </header>
      <div className="flow-progress" role="progressbar" aria-label={t('reading_progress')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
        <i style={{clipPath:'inset(0 '+(100-progress)+'% 0 0)'}} />
      </div>

      {mobileNavActive && (
        <>
          <div
            className="mobile-nav-overlay"
            onClick={closeMenus}
            aria-hidden="true"
          ></div>

          <nav
            id="mobile-navigation"
            className="mobile-nav-panel"
            aria-label={t('header_navigation')}
          >
            <div className="mobile-nav-header">
              <span className="mobile-nav-title">
                {t('header_navigation')}
              </span>

              <button
                type="button"
                className="mobile-nav-close-btn"
                onClick={closeMenus}
                aria-label={t('header_close_menu')}
              >
                <i
                  className="bi bi-x-lg"
                  aria-hidden="true"
                ></i>
              </button>
            </div>

            <ul className="mobile-nav-list">
              {renderNavItems()}
            </ul>

            <div className="mobile-nav-footer">
              <span className="mobile-nav-footer-label">
                {t('header_documents')}
              </span>

              <div className="mobile-cv-links">
                {CURRICULA.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-cv-link"
                    onClick={closeMenus}
                  >
                    <i
                      className={`bi ${item.icon}`}
                      aria-hidden="true"
                    ></i>

                    <span data-translate={item.key}>
                      {t(item.key)}
                    </span>

                    <i
                      className="bi bi-arrow-up-right"
                      aria-hidden="true"
                    ></i>
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </>
      )}
    </>
  );
};

export default Header;

