import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import SectionLabel from '../../services/SectionLabel';

const Section = ({ id, className, titleKey, children, decoration, afterContent }) => {
  const { t } = useTranslation();
  const titleId = `${id}-title`;

  return (
    <section id={id} className={`section ${className}`} aria-labelledby={titleId}>
      {decoration}
      <div className="container section-container">
        <div className="section-heading">
          <SectionLabel sectionId={id} />
          <h2 id={titleId} className="section-title" data-aos="fade-up">{t(titleKey)}</h2>
        </div>
        {children}
      </div>
      {afterContent}
    </section>
  );
};

export default Section;
