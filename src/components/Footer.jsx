import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useSectionNavigation } from '../hooks/useSectionNavigation';
import CurriculumDropdown from './shared/CurriculumDropdown';

export default function Footer(){
  const {language}=useTranslation();
  const go=useSectionNavigation();
  const en=language==='en';

  return <footer id="footer" className="signature">
    <div className="ed-wrap">
      <div className="signature-main">
        <div>
          <span className="kicker signature-kicker">{en?'Full-stack developer':'Desenvolvedor Full Stack'}</span>
          <button className="signature-name" type="button" onClick={()=>go('hero')}>
            Matheus <em>Abib</em>
          </button>
          <p className="signature-location"><i className="bi bi-geo-alt" aria-hidden="true"/>Mogi das Cruzes, SP</p>
        </div>
        <div className="signature-actions">
          <CurriculumDropdown direction="up" fullLabel />
        </div>
      </div>
      <div className="signature-base">
        <span>© {new Date().getFullYear()} Matheus Bilitardo Abib</span>
      </div>
    </div>
  </footer>;
}