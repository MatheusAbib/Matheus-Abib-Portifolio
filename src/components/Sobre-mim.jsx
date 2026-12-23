import SectionLabel from '../services/SectionLabel';
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

export default function About(){
  const {language,t}=useTranslation();
  const en=language==='en';
  return <section id="sobre-mim" className="sheet" aria-labelledby="story">
    <SectionLabel sectionId="sobre-mim"/>
    <div className="ed-wrap">

      <h2 id="story" className="section-title">{en?'Before I design a screen, I want to understand ':'Antes de desenhar uma tela, quero entender '}<em>{en?'who will use it.':'quem vai usar.'}</em></h2>
      <div className="bio">
        <div>
          <p>{en?'I started at BootComp, helping customers configure chatbots and testing their conversations. That experience taught me to look at software from the perspective of the person trying to get something done.':'Comecei na BootComp, onde ajudava clientes a configurar chatbots e testava os fluxos de atendimento. Foi ali que aprendi a olhar para um sistema pela perspectiva de quem precisa resolver um problema com ele.'}</p>
          <p>{en?'Today I work as a software development intern at Mogi das Cruzes City Hall. I meet with teams across municipal departments, map their processes and build web applications with Angular and Spring Boot. I also investigate reported issues and test fixes.':'Hoje, no estágio em desenvolvimento na Prefeitura de Mogi das Cruzes, converso com equipes de diferentes secretarias, mapeio processos e desenvolvo aplicações com Angular e Spring Boot. Também investigo falhas relatadas pelos servidores e testo as correções.'}</p>
          <p>{en?'I graduated in Systems Analysis and Development at Fatec and now study Software Engineering at UMC. In my own projects, I use React to build management tools like Imperatore. For Florenza, I combined Vue and AI to identify plants from photos.':'Sou formado em Análise e Desenvolvimento de Sistemas pela Fatec e curso Engenharia de Software na UMC. Nos meus projetos, uso React para criar sistemas de gestão como o Imperatore. No Florenza, combinei Vue e inteligência artificial para identificar plantas por foto.'}</p>
        </div>
        <aside className="profile-facts">
          <div><i className="bi bi-geo-alt" aria-hidden="true"/><div><strong>{t('profile_location')}</strong><span>Mogi das Cruzes, SP</span></div></div>
          <div><i className="bi bi-briefcase" aria-hidden="true"/><div><strong>{t('profile_availability')}</strong><span>{en?'On-site, hybrid or remote':'Presencial, híbrido ou remoto'}</span><span>{en?'Open to travel and relocation':'Disponível para viagens e mudança'}</span></div></div>
          <div><i className="bi bi-translate" aria-hidden="true"/><div><strong>{t('profile_languages')}</strong>
            <dl>{[[en?'Portuguese':'Português',en?'Native':'Nativo'],[en?'English':'Inglês','C1'],[en?'Italian':'Italiano','A2']].map(([name,level])=><div key={name}><dt>{name}</dt><dd>{level}</dd></div>)}</dl>
          </div></div>
        </aside>
      </div>
    </div>
  </section>;
}
