import React, { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import '../../styles/components/curriculum.css';

export const CURRICULA = [
  { key: 'cv_portuguese', href: '/assets/CV/matheus_abib_curriculo.pdf', icon: 'bi-flag' },
  { key: 'cv_english', href: '/assets/CV/matheus_abib_resume.pdf', icon: 'bi-globe2' }
];

const CurriculumDropdown = ({ direction = "up", visible = true, openOnHover = true, fullLabel = false }) => {
  const { t, language } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const optionsId = useId();
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => { setIsOpen(false); }, [visible, language]);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutside = (event) => {
      if (!dropdownRef.current?.contains(event.target)) setIsOpen(false);
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div className={`curriculum-dropdown curriculum-dropdown--${direction}`} ref={dropdownRef}
      onPointerEnter={(event) => {
        if (openOnHover && visible && window.matchMedia('(min-width: 769px) and (hover: hover) and (pointer: fine)').matches && event.pointerType === 'mouse') setIsOpen(true);
      }}
      onPointerLeave={(event) => {
        if (openOnHover && event.pointerType === 'mouse' && !event.currentTarget.querySelector('a:focus')) setIsOpen(false);
      }}
      onBlur={(event) => {
        if (openOnHover && !event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="curriculum-trigger"
        onClick={(event) => {
          if (openOnHover && window.matchMedia('(min-width: 769px) and (hover: hover) and (pointer: fine)').matches && event.nativeEvent.pointerType === 'mouse' && event.detail > 0) setIsOpen(true);
          else setIsOpen((current) => !current);
        }}
        aria-expanded={isOpen}
        aria-controls={isOpen ? optionsId : undefined}
      >
        <i className="bi bi-download" aria-hidden="true" />
        {fullLabel ? (
          <span>{language === 'en' ? 'Resume' : 'Currículo'}</span>
        ) : (
          <>
            <span className="curriculum-label-full">{t('about_cv_button')}</span>
            <span className="curriculum-label-short">CV</span>
          </>
        )}
        <i className={`bi bi-chevron-${isOpen ? 'up' : 'down'}`} aria-hidden="true" />
      </button>
      {isOpen && (
        <ul className="curriculum-options" id={optionsId}>
          {CURRICULA.map((item) => (
            <li key={item.key}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
                <i className={`bi ${item.icon}`} aria-hidden="true" />
                {t(item.key)}
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CurriculumDropdown;
