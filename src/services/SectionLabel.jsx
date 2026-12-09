import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

const LABELS = {
  'sobre-mim': 'sticky_about',
  journey: 'sticky_trajectory',
  skills: 'sticky_hard_skills',
  certificates: 'sticky_certificates',
  publicacao: 'sticky_publications',
  portfolio: 'sticky_projects',
  'form-section': 'sticky_contact'
};

const SectionLabel = ({ sectionId }) => {
  const { t } = useTranslation();
  const labelKey = LABELS[sectionId];

  if (!labelKey) return null;

  return (
    <div className="section-sticky-label">
      <span>{t(labelKey)}</span>
    </div>
  );
};

export default SectionLabel;
