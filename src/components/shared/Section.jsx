import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import SectionLabel from '../../services/SectionLabel';

const Section = ({ id, className, titleKey, children, decoration, afterContent }) => {
  const { t } = useTranslation();
  const titleId = `${id}-title`;

  const content = <>
      <div className="container section-container">
        <div className="section-heading">

          <h2 id={titleId} className="section-title">{t(titleKey)}</h2>
        </div>
        {children}
      </div>
      {afterContent}
  </>;
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={titleId}>
      {decoration}
      <SectionLabel sectionId={id} />
      {id==='portfolio'?<div className="work-stage">{content}</div>:content}
    </section>
  );
};

export default Section;

