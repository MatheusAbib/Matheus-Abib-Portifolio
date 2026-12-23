import { getFatecSkills } from '../utils/fatecSkills';
import Badge, { BadgeGroup } from './shared/Badge';
import React, { useState, useLayoutEffect, useRef } from 'react';
import { useTranslation } from '../hooks/useTranslation';

const certificates = [
    {
      id: 'diploma',
      title_key: 'certificate_diploma_title',
      institution: 'Fatec de Mogi das Cruzes',
      date: '2026',
      image: 'assets/img/services/Diploma-Fatec.png',
      icon: 'bi bi-mortarboard'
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

export function CertificateButton({ onClick }) {
  const { language } = useTranslation();
  const en = language === 'en';

  return (
    <button
      className="cert-access"
      type="button"
      aria-haspopup="dialog"
      onClick={onClick}
    >
      <i className="bi bi-award" aria-hidden="true" />
      <span className="cert-caption">
        <strong>
          {en ? 'Certificates and diplomas' : 'Certificados e diplomas'}
        </strong>
        <span>
          {en ? 'View documents' : 'Ver documentos'} ({certificates.length})
        </span>
      </span>
      <i className="bi bi-arrow-right" aria-hidden="true" />
    </button>
  );
}

const Certificates = ({ onClose }) => {
  const dialog = useRef(null);
  const { t, language } = useTranslation();
  const en = language === 'en';

  const [index, setIndex] = useState(0);
  const [imageStatus, setImageStatus] = useState('loading');

  const selected = certificates[index];

  const getTitle = certificate =>
    certificate.id === 'diploma'
      ? en
        ? 'Systems Analysis and Development'
        : 'Análise e Desenvolvimento de Sistemas'
      : t(certificate.title_key);

  const select = next => {
    if (next === index) return;
    setImageStatus('loading');
    setIndex(next);
  };

  const navigate = direction => {
    select(
      (index + direction + certificates.length) % certificates.length
    );
  };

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

  return (
    <dialog
      ref={dialog}
      className="cert-dialog"
      data-lenis-prevent
      aria-labelledby="cert-heading"
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={event => {
        if (event.target.tagName === 'SELECT') return;

        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          navigate(-1);
        }

        if (event.key === 'ArrowRight') {
          event.preventDefault();
          navigate(1);
        }
      }}
    >
      <div className="cert-gallery">
        <header className="cert-gallery-header">
          <h3 id="cert-heading">
            {en ? 'Certificates and diplomas' : 'Certificados e diplomas'}
          </h3>

          <button
            type="button"
            className="cert-dismiss"
            onClick={onClose}
            aria-label={t('cert_close')}
            autoFocus
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        </header>

        <div className="cert-gallery-body">
          <div className="cert-gallery-navigation">
    <button
        type="button"
        onClick={() => navigate(-1)}
        aria-label={en ? 'Previous document' : 'Documento anterior'}
    >
        <i className="bi bi-chevron-left" aria-hidden="true" />
    </button>

    <div className="cert-navigation-label" aria-live="polite">
        <strong>{getTitle(selected)}</strong>
        
    </div>

    <button
        type="button"
        onClick={() => navigate(1)}
        aria-label={en ? 'Next document' : 'Próximo documento'}
    >
        <i className="bi bi-chevron-right" aria-hidden="true" />
    </button>
</div>

          <a
            className="cert-gallery-image"
            href={selected.image}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('cert_original')}
          >
            {imageStatus === 'loading' && (
              <span
                className="certificate-spinner"
                role="status"
                aria-label={t('cert_loading')}
              />
            )}

            {imageStatus === 'error' && (
              <span>{t('cert_image_error')}</span>
            )}

            <img
              key={selected.id}
              src={selected.image}
              alt={getTitle(selected)}
              hidden={imageStatus !== 'loaded'}
              onLoad={() => setImageStatus('loaded')}
              onError={() => setImageStatus('error')}
            />
          <i className="bi bi-arrows-fullscreen" aria-hidden="true" />
          </a>

          <div className="cert-gallery-info">
            <div>
              
              <p>{selected.institution} · {selected.date}</p>
            </div>
            <span className="cert-gallery-counter" aria-live="polite">{index + 1} {en ? 'of' : 'de'} {certificates.length}</span>

            
          </div>

                    <div className="cert-gallery-details">
            <p className="certificate-description">
              {selected.id === 'diploma'
                ? en
                  ? 'Higher education degree in Systems Analysis and Development, covering software development, databases, systems architecture and software engineering.'
                  : 'Graduação em Análise e Desenvolvimento de Sistemas, abrangendo desenvolvimento de software, bancos de dados, arquitetura de sistemas e engenharia de software.'
                : t(selected.description_key)}
            </p>

            <div className="certificate-skills">
              <span>{selected.id === 'diploma' ? (en ? 'Skills developed' : 'Competências desenvolvidas') : t('certificate_skills_developed')}</span>

              <BadgeGroup color="var(--accent-color)">
                {(selected.id === 'diploma'
                  ? getFatecSkills(language)
                  : selected.skills || []
                ).map(skill => (
                  <Badge key={skill}>
                    {en
                      ? (skill === 'Redes Neurais' ? 'Neural Networks' : skill)
                      : ({
                          'Cloud Computing': 'Computação em nuvem',
                          'Database': 'Banco de dados',
                          'Data Analysis': 'Análise de dados',
                          'Spreadsheet Management': 'Gestão de planilhas',
                          'Machine Learning': 'Aprendizado de máquina',
                          'Deep Learning': 'Aprendizado profundo',
                          'Software Development': 'Desenvolvimento de software',
                          'Software Engineering': 'Engenharia de software'
                        }[skill] || skill)}
                  </Badge>
                ))}
              </BadgeGroup>
            </div>
          </div>

        </div>
      </div>
    </dialog>
  );
};

export default Certificates;
