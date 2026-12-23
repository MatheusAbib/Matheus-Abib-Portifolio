import React from 'react';
import {useTranslation} from '../../hooks/useTranslation';

const labels={
  hero:'', 'sobre-mim':'sticky_about', portfolio:'sticky_projects',
  journey:'sticky_trajectory',skills:'sticky_hard_skills',publicacao:'sticky_publications','form-section':'sticky_contact'
};
export default function SectionLabel({sectionId}){
  const {language,t}=useTranslation();
  const en=language==='en';
  if(sectionId==='numbers') return null;
  const label=sectionId==='hero'?(en?'Home':'Início'):sectionId==='numbers'?(en?'In numbers':'Em números'):t(labels[sectionId]);
  return <div aria-hidden="true" className="section-rail"><div className="section-sticky-label">
    <span>{String(Object.keys(labels).indexOf(sectionId)+1).padStart(2,'0')}</span>{label}
  </div></div>;
}
