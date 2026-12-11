import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import Section from './shared/Section';
import Panel from './shared/Panel';
import Badge, { BadgeGroup } from './shared/Badge';
import CurriculumDropdown from './shared/CurriculumDropdown';

const EMAIL = 'matheus.abib.ma@gmail.com';

const SOCIAL_LINKS = [
  { name: 'GitHub', icon: 'bi-github', href: 'https://github.com/MatheusAbib', tooltip: '/MatheusAbib' },
  { name: 'LinkedIn', icon: 'bi-linkedin', href: 'https://www.linkedin.com/in/matheusabib/', tooltip: '/in/matheusabib' },
  { name: 'WhatsApp', icon: 'bi-whatsapp', href: 'https://wa.me/5511975072008', tooltip: '(11) 97507-2008' }
];



const AboutActions = ({ onCopyEmail }) => {
  const { t } = useTranslation();
  const copyLabel = t('profile_copy_email');

  return (
    <div className="about-actions">
      <CurriculumDropdown />
      <div className="about-socials">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.name}
            className="about-social-link"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            data-tooltip={link.tooltip}
            aria-label={link.name}
          >
            <i className={`bi ${link.icon}`} aria-hidden="true" />
          </a>
        ))}
        <button type="button" className="about-social-link" onClick={onCopyEmail} data-tooltip={EMAIL} aria-label={copyLabel}>
          <i className="bi bi-envelope" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

const Biography = () => {
  const { t, translateHTML } = useTranslation();
  
  const topics = [
    { key: 'hero_desc_1', label: t('profile_experience') },
    { key: 'hero_desc_2', label: t('profile_education') },
    { key: 'hero_desc_3', label: t('profile_skills') }
  ];

  return (
    <div className="about-biography">
      {topics.map(({ key, label }, index) => (
        <div className="about-topic" key={key}>
          <h3>
            <span className="about-topic-number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            {label}
          </h3>
          <p dangerouslySetInnerHTML={translateHTML(key)} />
        </div>
      ))}
    </div>
  );
};

const ProfileGroup = ({ icon, title, children }) => (
  <div className="about-profile-group">
    <dt>
      <span className="about-profile-icon" aria-hidden="true">
        <i className={`bi ${icon}`} />
      </span>
      {title}
    </dt>
    {children}
  </div>
);

const AboutProfile = ({ onCopyEmail }) => {
  const { t } = useTranslation();
  
  const specialties = [t('profile_development'), t('profile_design'), t('profile_architecture'), t('profile_integration')];
  const modalities = [t('profile_remote'), t('profile_hybrid'), t('profile_onsite')];
  const mobility = [t('profile_travel'), t('profile_relocation')];
  const languages = [
    [t('profile_portuguese'), t('profile_native')],
    [t('profile_english'), t('profile_advanced')],
    [t('profile_italian'), t('profile_beginner')]
  ];

  return (
    <Panel as="aside" className="about-profile" aria-labelledby="about-profile-title" title={t('profile_summary')} titleId="about-profile-title">
      <dl className="about-profile-list">
        <ProfileGroup icon="bi-geo-alt" title={t('profile_location')}>
          <dd>Mogi das Cruzes, SP</dd>
        </ProfileGroup>
        <ProfileGroup icon="bi-code-slash" title={t('profile_specialty')}>
          <dd>
            <ul className="about-profile-specialties">
              {specialties.map(item => <li key={item}>{item}</li>)}
            </ul>
          </dd>
        </ProfileGroup>
        <ProfileGroup icon="bi-briefcase" title={t('profile_availability')}>
          <dd className="about-profile-availability">
            <BadgeGroup color="var(--accent-color)">
              {modalities.map(item => <Badge key={item}>{item}</Badge>)}
            </BadgeGroup>
            <ul className="about-profile-mobility">
              {mobility.map(item => (
                <li key={item}><i className="bi bi-check2" aria-hidden="true" /><span>{item}</span></li>
              ))}
            </ul>
          </dd>
        </ProfileGroup>
        <ProfileGroup icon="bi-translate" title={t('profile_languages')}>
          <dd>
            <ul className="about-profile-languages">
              {languages.map(([name, level]) => (
                <li key={name}><span>{name}</span><small>{level}</small></li>
              ))}
            </ul>
          </dd>
        </ProfileGroup>
      </dl>
      <AboutActions onCopyEmail={onCopyEmail} />
    </Panel>
  );
};

const SobreMim = () => {
  const { t } = useTranslation();
  const [showNotification, setShowNotification] = useState(false);
  const notificationTimeoutRef = useRef(null);

  useEffect(() => () => clearTimeout(notificationTimeoutRef.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      clearTimeout(notificationTimeoutRef.current);
      setShowNotification(true);
      notificationTimeoutRef.current = setTimeout(() => setShowNotification(false), 5000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const notification = showNotification && (
    <div className="email-notification show" role="status">
      <i className="bi bi-check-circle-fill" aria-hidden="true" />
      <span>{t('email_copied')}</span>
    </div>
  );

  return (
    <Section id="sobre-mim" className="sobre-mim" titleKey="about_title" afterContent={notification}>
      <div className="about-layout">
        <div className="about-introduction">
          <Biography />
        </div>
        <AboutProfile onCopyEmail={copyEmail} />
      </div>
    </Section>
  );
};

export default SobreMim;
