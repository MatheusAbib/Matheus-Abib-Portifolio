import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useSectionNavigation } from '../hooks/useSectionNavigation';
import CurriculumDropdown from './shared/CurriculumDropdown';

export default function Footer(){
  const {language}=useTranslation();
  const go=useSectionNavigation();
  const en=language==='en';

  const socials=[
    ['whatsapp','WhatsApp','https://wa.me/5511975072008','(11) 97507-2008'],
    ['linkedin','LinkedIn','https://www.linkedin.com/in/matheusabib/','/in/matheusabib'],
    ['github','GitHub','https://github.com/MatheusAbib','@MatheusAbib']
  ];

  return <footer id="footer" className="signature">
    <div className="ed-wrap">
      <div className="signature-main">
        <div>
          <button className="signature-name" type="button" onClick={()=>go('hero')}>
            Matheus <em>Abib</em>
          </button>
          <p>{en?'Full-stack developer':'Desenvolvedor Full Stack'} · Mogi das Cruzes, SP</p>
        </div>
        <div className="signature-actions">
          <CurriculumDropdown direction="up" fullLabel />
          <div className="signature-socials">
            {socials.map(([icon,name,url,value])=>
              <a key={icon} aria-label={`${name}: ${value}`} data-social-tooltip={value}
                href={url} target="_blank" rel="noreferrer">
                <i className={'bi bi-'+icon} aria-hidden="true"/>
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="signature-base">
        <span>© {new Date().getFullYear()} Matheus Bilitardo Abib</span>
      </div>
    </div>
  </footer>;
}