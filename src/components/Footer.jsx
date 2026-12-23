import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useSectionNavigation } from '../hooks/useSectionNavigation';
import CurriculumDropdown from './shared/CurriculumDropdown';

export default function Footer(){
  const {language,t}=useTranslation();
  const go=useSectionNavigation();
  const en=language==='en';
  return <footer id="footer" className="signature">
    <div className="ed-wrap">
      <div className="signature-main">
        <div><button className="signature-name" type="button" onClick={()=>go('hero')}>Matheus <em>Abib</em></button>
          <p>{en?'Full-stack developer':'Desenvolvedor Full Stack'} · Mogi das Cruzes, SP</p>
        </div>
        <nav aria-label={en?'Footer':'Rodapé'}>
          {[['sobre-mim','menu_about'],['portfolio','menu_projects'],['journey','menu_methodologies'],['form-section','menu_contact']].map(([id,key])=>
            <a key={id} href={'#'+id} onClick={event=>{event.preventDefault();go(id)}}>{t(key)}</a>)}
        </nav>
        <CurriculumDropdown direction="up"/>
      </div>
      <div className="signature-base"><span>© {new Date().getFullYear()} Matheus Bilitardo Abib</span>
        <div>{[['github','GitHub','https://github.com/MatheusAbib'],['linkedin','LinkedIn','https://www.linkedin.com/in/matheusabib/'],['whatsapp','WhatsApp','https://wa.me/5511975072008']].map(([icon,name,url])=>
          <a key={icon} aria-label={name} href={url} target="_blank" rel="noreferrer"><i className={'bi bi-'+icon} aria-hidden="true"/></a>)}</div>
      </div>
    </div>
  </footer>;
}
