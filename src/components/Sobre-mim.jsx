import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import Section from './shared/Section';
import Panel from './shared/Panel';
import Badge, { BadgeGroup } from './shared/Badge';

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

const AboutProfile = () => {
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
    </Panel>
  );
};

const SobreMim = () => {
  return (
    <Section id="sobre-mim" className="sobre-mim" titleKey="about_title">
      <div className="about-layout">
        <div className="about-introduction">
          <Biography />
        </div>
        <AboutProfile />
      </div>
    </Section>
  );
};

export default SobreMim;
