import React, { useState, useLayoutEffect, useRef } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import Badge, { BadgeGroup } from './shared/Badge';
import Panel from './shared/Panel';
import ImagePreviewModal from './shared/ImagePreviewModal';

const certificates = [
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
      id: 'aws',
      title_key: 'certificate_aws_title',
      institution: 'Amazon Web Services (AWS)',
      description_key: 'certificate_aws_desc',
      skills: ['AWS', 'Cloud Computing', 'IAM', 'EC2', 'ECS', 'EKS', 'Fargate', 'Lambda', 'VPC', 'RDS', 'ELB', 'Auto Scaling'],
      date: '2026',
      image: 'assets/img/services/AWS-Technical-Essentials.webp',
      icon: 'bi bi-cloud'
    },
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
      skills: ['Java', 'Spring Boot', 'API Rest', 'Database', 'Lombok'],
      date: '2025',
      image: 'assets/img/services/Java.png',
      icon: 'bi bi-cup-hot'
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
        'Data Analysis',
        'Spreadsheet Management'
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
        'Database',
        'SQL',
        'Spreadsheet Management',
        'Data Analysis'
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
        'Machine Learning',
        'Deep Learning',
        'Redes Neurais',
        'Data Analysis'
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

export function CertificateButton({ onClick }) {
  const { t } = useTranslation();
  return (
    <button className="cert-access" type="button" aria-haspopup="dialog" onClick={onClick}>
      <i aria-hidden="true" className="bi bi-award" />
      <span className="cert-caption">
        <strong>{t('cert_courses')}</strong>
        <span>{t('cert_access')} ({certificates.length})</span>
      </span>
      <i aria-hidden="true" className="bi bi-arrow-right" />
    </button>
  );
}

const Certificates = ({ onClose }) => {
  const dialog = useRef(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    const previous = document.body.style.overflow;
    const trigger = document.activeElement;
    document.body.style.overflow = 'hidden';
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = previous;
      trigger?.focus?.({ preventScroll: true });
    };
  }, []);
  const { t, language } = useTranslation();
  const [selected, setSelected] = useState(certificates[0]);
  const [open, setOpen] = useState(false);
  const labels = { 'Cloud Computing': 'Computação em nuvem', Database: 'Banco de dados', 'Data Analysis': 'Análise de dados', 'Spreadsheet Management': 'Gestão de planilhas', 'Machine Learning': 'Aprendizado de máquina', 'Deep Learning': 'Aprendizado profundo' };
  return (
    <dialog ref={dialog} className="certificates-section cert-dialog" data-lenis-prevent
      aria-labelledby="cert-heading" onCancel={event => {
        event.preventDefault();
        if (!open) onClose();
      }} onClick={event => {
        if (event.target === event.currentTarget && !open) onClose();
      }}>
      <Panel className="certificate-panel" titleId="cert-heading" title={t('cert_collection')}
        headerAction={<button type="button" className="cert-dismiss" onClick={onClose} aria-label={t('cert_close')}><i className="bi bi-x-lg" aria-hidden="true" /></button>}>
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
            <div className="certificate-skills"><span>{t('certificate_skills_developed')}</span><BadgeGroup color="var(--certificate-color)">{selected.skills.map(skill => <Badge key={skill}>{language === 'en' ? (skill === 'Redes Neurais' ? 'Neural Networks' : skill) : (labels[skill] || skill)}</Badge>)}</BadgeGroup></div>
          </article>
        </div>
      </Panel>
      {open && <ImagePreviewModal title={language === 'en' ? 'Certificate preview' : 'Visualização do certificado'} closeLabel={t('cert_close')} onClose={() => setOpen(false)} infoTitle={t(selected.title_key)} subtitle={<>{selected.institution} <span aria-hidden="true">·</span> {selected.date}</>} href={selected.image} linkLabel={t('cert_original')}>
        <a className="certificate-original-link" href={selected.image} target="_blank" rel="noopener noreferrer" aria-label={t('cert_original')}>
          <CertificateImage certificate={selected} t={t} />
        </a>
      </ImagePreviewModal>}
    </dialog>
  );
};

export default Certificates;
