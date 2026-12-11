import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import Section from './shared/Section';
import Badge, { BadgeGroup } from './shared/Badge';
import Panel from './shared/Panel';
import ImagePreviewModal from './shared/ImagePreviewModal';

const certificates = [
    {
      id: 'react',
      title_key: 'certificate_react_title',
      institution: 'Cursa',
      description_key: 'certificate_react_desc',
      skills: ['React', 'API Rest', 'JavaScript'],
      date: '2026',
      image: 'assets/img/services/react.png',
      icon: 'bi bi-filetype-js'
    },
    {
      id: 'java',
      title_key: 'certificate_java_title',
      institution: 'Rocketseat',
      description_key: 'certificate_java_desc',
      skills: ['Java', 'Spring Boot', 'API Rest', 'certificate_skill_database', 'Lombok'],
      date: '2025',
      image: 'assets/img/services/Java.png',
      icon: 'bi bi-cup-hot'
    },
    {
      id: 'webdev',
      title_key: 'certificate_webdev_title',
      institution: 'Coursera - Johns Hopkins University',
      description_key: 'certificate_webdev_desc',
      skills: ['CSS', 'HTML', 'JavaScript', 'Bootstrap', 'AJAX'],
      date: '2024',
      image: 'assets/img/services/Web-Development.jpg',
      icon: 'bi bi-code-slash'
    },
    {
      id: 'powerbi',
      title_key: 'certificate_powerbi_title',
      institution: 'Data Science Academy',
      description_key: 'certificate_powerbi_desc',
      skills: [
        'Microsoft Power BI',
        'Microsoft Excel',
        'Dashboards',
        'certificate_skill_data_analysis',
        'certificate_skill_spreadsheet_management'
      ],
      date: '2024',
      image: 'assets/img/services/Power-BI.jpg',
      icon: 'bi bi-bar-chart-line'
    },
    {
      id: 'database',
      title_key: 'certificate_database_title',
      institution: 'IFSul - Plataforma Mundi',
      description_key: 'certificate_database_desc',
      skills: [
        'certificate_skill_database',
        'SQL',
        'certificate_skill_spreadsheet_management',
        'certificate_skill_data_analysis'
      ],
      date: '2024',
      image: 'assets/img/services/Banco-de-Dados.jpg',
      icon: 'bi bi-database'
    },
    {
      id: 'ia',
      title_key: 'certificate_ia_title',
      institution: 'Alura + Google',
      description_key: 'certificate_ia_desc',
      skills: [
        'Python',
        'certificate_skill_machine_learning',
        'certificate_skill_deep_learning',
        'certificate_skill_redes_neurais',
        'certificate_skill_data_analysis'
      ],
      date: '2024',
      image: 'assets/img/services/IA.jpg',
      icon: 'bi bi-cpu'
    }
  ];
const CertificateImage = ({ certificate, t }) => {
  const [status, setStatus] = useState('loading');
  return (
    <div className="certificate-image">
      {status === 'loading' && <div className="certificate-spinner" role="status" aria-label={t('cert_loading')} />}
      {status === 'error' && <span>{t('cert_image_error')}</span>}
      <img src={certificate.image} alt={t(certificate.title_key)} onLoad={() => setStatus('loaded')} onError={() => setStatus('error')} hidden={status !== 'loaded'} />
    </div>
  );
};

const Certificates = () => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState(certificates[0]);
  const [open, setOpen] = useState(false);
  return (
    <Section id="certificates" className="certificates-section" titleKey="menu_certificates">
      <Panel className="certificate-panel" title={t('cert_collection')}>
        <div className="certificate-collection">
          <div className="certificate-list" role="group" aria-label={t('menu_certificates')}>
            {certificates.map((cert, index) => (
              <button key={cert.id} type="button" className="certificate-option" data-certificate={cert.id} aria-pressed={selected.id === cert.id} onClick={() => setSelected(cert)}>
                <span className="certificate-number">{String(index + 1).padStart(2, '0')}</span>
                <i className={cert.icon} aria-hidden="true" />
                <span className="certificate-option-text"><strong>{t(cert.title_key)}</strong><small>{cert.institution}</small></span>
                <i className="bi bi-chevron-right" aria-hidden="true" />
              </button>
            ))}
          </div>
          <article className="certificate-detail" data-certificate={selected.id} key={selected.id}>
            <button type="button" className="certificate-preview" onClick={() => setOpen(true)} aria-label={t('cert_view')}>
              <CertificateImage certificate={selected} t={t} />
              <span className="certificate-expand"><i className="bi bi-arrows-fullscreen" aria-hidden="true" /></span>
            </button>
            <div className="certificate-heading">
              <span className="certificate-detail-icon"><i className={selected.icon} aria-hidden="true" /></span>
              <div className="certificate-heading-text">
                <h3>{t(selected.title_key)}</h3>
                <p className="certificate-institution">{selected.institution}</p>
              </div>
              <span className="certificate-year">{selected.date}</span>
            </div>
            <p className="certificate-description">{t(selected.description_key)}</p>
            <div className="certificate-skills"><span>{t('certificate_skills_developed')}</span><BadgeGroup color="var(--certificate-color)">{selected.skills.map(skill => <Badge key={skill}>{t(skill)}</Badge>)}</BadgeGroup></div>
          </article>
        </div>
      </Panel>
      {open && <ImagePreviewModal title={t('cert_preview_title')} closeLabel={t('cert_close')} onClose={() => setOpen(false)} infoTitle={t(selected.title_key)} subtitle={<>{selected.institution} <span aria-hidden="true">·</span> {selected.date}</>} href={selected.image} linkLabel={t('cert_original')}>
        <CertificateImage certificate={selected} t={t} />
      </ImagePreviewModal>}
    </Section>
  );
};

export default Certificates;
