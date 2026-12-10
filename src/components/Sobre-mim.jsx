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

const PROFILE_LABELS = {
  "pt": {
    "summary": "Informações profissionais",
    "experience": "Desenvolvimento de software",
    "education": "Formação acadêmica",
    "skills": "Competências complementares",
    "location": "Localização",
    "specialty": "Especialidades",
    "development": "Desenvolvimento full-stack",
    "design": "Design de interfaces (UI/UX)",
    "architecture": "Arquitetura de software",
    "integration": "Integração de sistemas e APIs",
    "availability": "Disponibilidade profissional",
    "remote": "Remoto",
    "hybrid": "Híbrido",
    "onsite": "Presencial",
    "travel": "Disponibilidade para viagens",
    "relocation": "Disponibilidade para mudança de residência",
    "languages": "Idiomas",
    "portuguese": "Português",
    "english": "Inglês",
    "italian": "Italiano",
    "native": "Nativo",
    "advanced": "Avançado",
    "beginner": "Iniciante"
  },
  "en": {
    "summary": "Professional information",
    "experience": "Software development",
    "education": "Education",
    "skills": "Complementary skills",
    "location": "Location",
    "specialty": "Specialties",
    "development": "Full-stack development",
    "design": "Interface design (UI/UX)",
    "architecture": "Software architecture",
    "integration": "Systems and API integration",
    "availability": "Work availability",
    "remote": "Remote",
    "hybrid": "Hybrid",
    "onsite": "On-site",
    "travel": "Available to travel",
    "relocation": "Willing to relocate",
    "languages": "Languages",
    "portuguese": "Portuguese",
    "english": "English",
    "italian": "Italian",
    "native": "Native",
    "advanced": "Advanced",
    "beginner": "Beginner"
  }
};

const AboutActions = ({ onCopyEmail }) => {
  const { language } = useTranslation();
  const copyLabel = language === 'pt' ? 'Copiar e-mail' : 'Copy email';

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
  const { language, translateHTML } = useTranslation();
  const labels = PROFILE_LABELS[language] || PROFILE_LABELS.pt;
  const topics = [
    { key: 'hero_desc_1', label: labels.experience },
    { key: 'hero_desc_2', label: labels.education },
    { key: 'hero_desc_3', label: labels.skills }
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
  const { language } = useTranslation();
  const labels = PROFILE_LABELS[language] || PROFILE_LABELS.pt;
  const specialties = [labels.development, labels.design, labels.architecture, labels.integration];
  const modalities = [labels.remote, labels.hybrid, labels.onsite];
  const mobility = [labels.travel, labels.relocation];
  const languages = [
    [labels.portuguese, labels.native],
    [labels.english, labels.advanced],
    [labels.italian, labels.beginner]
  ];

  return (
    <Panel as="aside" className="about-profile" aria-labelledby="about-profile-title" title={labels.summary} titleId="about-profile-title">
      <dl className="about-profile-list">
        <ProfileGroup icon="bi-geo-alt" title={labels.location}>
          <dd>Mogi das Cruzes, SP</dd>
        </ProfileGroup>
        <ProfileGroup icon="bi-code-slash" title={labels.specialty}>
          <dd>
            <ul className="about-profile-specialties">
              {specialties.map(item => <li key={item}>{item}</li>)}
            </ul>
          </dd>
        </ProfileGroup>
        <ProfileGroup icon="bi-briefcase" title={labels.availability}>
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
        <ProfileGroup icon="bi-translate" title={labels.languages}>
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