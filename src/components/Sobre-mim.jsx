import SocialLinks from './shared/SocialLinks';
import SectionLabel from './shared/SectionLabel';
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

export default function About(){
  const {language,t}=useTranslation();
  const en=language==='en';
  return <section id="sobre-mim" className="sheet" aria-labelledby="story">
    <SectionLabel sectionId="sobre-mim"/>
    <div className="ed-wrap">

      <h2 id="story" className="section-title">{en?'A little ':'Um pouco '}<em>{en?'about me.':'sobre mim.'}</em></h2>
      <div className="bio">
        <div className="bio-topics">
          <div className="bio-topic">
            <h3><span>01</span>{en?'Professional experience':'Experiência profissional'}</h3>
            <p>{en?'I am a Full Stack Software Developer with a background in technical support, QA and web development. I currently work in the public sector, developing solutions focused on process automation and the modernization of public services.':'Sou desenvolvedor de software Full Stack, com trajetória em suporte técnico, QA e desenvolvimento web. Atualmente, atuo no setor público, desenvolvendo soluções voltadas à automação de processos e à modernização dos serviços públicos.'}</p>
          </div>
          <div className="bio-topic">
            <h3><span>02</span>{en?'Education':'Formação acadêmica'}</h3>
            <p>{en?'I hold a degree in Systems Analysis and Development from Fatec Mogi das Cruzes and am currently pursuing a degree in Software Engineering at the University of Mogi das Cruzes (UMC).':'Sou graduado em Análise e Desenvolvimento de Sistemas pela Fatec de Mogi das Cruzes e curso Engenharia de Software na Universidade de Mogi das Cruzes (UMC).'}</p>
          </div>
          <div className="bio-topic">
            <h3><span>03</span>{en?'Technical skills':'Competências técnicas'}</h3>
            <p>{en?'My experience encompasses software architecture, requirements engineering, process modeling, agile methodologies (Scrum and Kanban), interface design (UI/UX) and the integration of artificial intelligence into applications, agents and automations.':'Minha experiência abrange arquitetura de software, engenharia de requisitos, modelagem de processos, metodologias ágeis (Scrum e Kanban), design de interfaces (UI/UX) e integração de inteligência artificial em aplicações, agentes e automações.'}</p>
          </div>
        </div>
        <aside className="profile-facts">
          <div><i className="bi bi-geo-alt" aria-hidden="true"/><div><strong>{t('profile_location')}</strong><span>Mogi das Cruzes, SP</span></div></div>
          <div><i className="bi bi-briefcase" aria-hidden="true"/><div><strong>{t('profile_availability')}</strong><div className="profile-modalities">
  {['profile_remote','profile_hybrid','profile_onsite'].map(key =>
    <span key={key}>{t(key)}</span>
  )}
</div>
<ul className="profile-mobility">
  {['profile_travel','profile_relocation'].map(key =>
    <li key={key}><i className="bi bi-check2" aria-hidden="true"/><span>{t(key)}</span></li>
  )}
</ul></div></div>
          <div><i className="bi bi-translate" aria-hidden="true"/><div><strong>{t('profile_languages')}</strong>
            <dl>{[[en?'Portuguese':'Português',en?'Native':'Nativo'],[en?'English':'Inglês','C1'],[en?'Italian':'Italiano','A2']].map(([name,level])=><div key={name}><dt>{name}</dt><dd>{level}</dd></div>)}</dl>
          </div></div>
          <SocialLinks className="profile-socials" />
        </aside>
      </div>
    </div>
  </section>;
}
