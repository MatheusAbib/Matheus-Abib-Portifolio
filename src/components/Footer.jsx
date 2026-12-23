import { createPortal } from 'react-dom';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import CurriculumDropdown from './shared/CurriculumDropdown';

const socialLinks = [
  { name: 'GitHub', icon: 'bi bi-github', href: 'https://github.com/MatheusAbib', tooltip: '/MatheusAbib' },
  { name: 'LinkedIn', icon: 'bi bi-linkedin', href: 'https://www.linkedin.com/in/matheusabib/', tooltip: '/in/matheusabib' },
  { name: 'WhatsApp', icon: 'bi bi-whatsapp', href: 'https://wa.me/5511975072008', tooltip: '(11) 97507-2008' }
];

const Footer = () => {
  const { t } = useTranslation();
  const [showNotification, setShowNotification] = useState(false);
  const notificationTimeoutRef = useRef(null);
  const emailLabel = t('footer_copy_email');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('matheus.abib.ma@gmail.com');
      setShowNotification(true);
      clearTimeout(notificationTimeoutRef.current);
      notificationTimeoutRef.current = setTimeout(() => setShowNotification(false), 5000);
    } catch {
      window.location.href = 'mailto:matheus.abib.ma@gmail.com';
    }
  };

  useEffect(() => () => clearTimeout(notificationTimeoutRef.current), []);

  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <h2 className="footer-name">Matheus Abib</h2>
            <p className="footer-role">{t('hero_role')}</p>
            <p className="footer-location"><i className="bi bi-geo-alt" aria-hidden="true" />{t('footer_location')}</p>
            <span className="footer-signature" aria-hidden="true" />
          </div>
          <div className="footer-actions">
            <div className="footer-socials">
              {socialLinks.map(social => (
                <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="footer-social-link" data-tooltip={social.tooltip} aria-label={social.name} title={social.name}>
                  <i className={social.icon} aria-hidden="true" />
                </a>
              ))}
              <button type="button" className="footer-social-link" onClick={copyEmail} data-tooltip="matheus.abib.ma@gmail.com" aria-label={emailLabel} title={emailLabel}>
                <i className="bi bi-envelope" aria-hidden="true" />
              </button>
            </div>
            <div className="footer-buttons">
              <CurriculumDropdown direction="up" />
              <a href="#form-section" className="footer-contact">{t('menu_contact')}<i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom-content">
          <p>{t('footer_copyright').replace(/2026/, String(new Date().getFullYear()))}</p>
          <button type="button" className="footer-back-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>
            {t('footer_back_to_top')}<i className="bi bi-arrow-up" aria-hidden="true" />
          </button>
        </div>
      </div>
      {showNotification && createPortal(<div className="portfolio-email-toast show" role="status" aria-live="polite"><i className="bi bi-check-circle-fill" aria-hidden="true" /><span>{t('email_copied')}</span></div>, document.body)}
    </footer>
  );
};

export default Footer;
