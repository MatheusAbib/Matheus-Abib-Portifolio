import { useState } from 'react';
import { getFatecSkills } from '../utils/fatecSkills';
import { CertificateButton } from './Certificados';
import { useTranslation } from '../hooks/useTranslation';
import Section from './shared/Section';
import Badge, { BadgeGroup } from './shared/Badge';


const experiences = [
  { id: 'exp_2', active: true },
  { id: 'exp_1' }
];

const education = [
  {
    id: 'journey_education_umc',
    active: true,
    topics: [
      "journey_topic_requirements_engineering",
      "journey_topic_system_modeling", "UML", "Scrum",
      "Flutter", "Power BI"
    ]
  },
  {
    id: 'journey_education_fatec',
    topics: []
  }
];

const academicDescriptions = {
  journey_education_umc: {
    pt: 'Aprofundamento em engenharia de software, levantamento de requisitos, modelagem de sistemas e metodologias de desenvolvimento, com foco na construção de soluções estruturadas.',
    en: 'Further studies in software engineering, requirements engineering, system modeling and development methodologies, focusing on structured software solutions.'
  },
  journey_education_fatec: {
    pt: 'Formação voltada à análise, ao desenvolvimento e à manutenção de sistemas, abrangendo programação, bancos de dados, qualidade de software e desenvolvimento de aplicações web.',
    en: 'Education focused on systems analysis, development and maintenance, covering programming, databases, software quality and web application development.'
  }
};

const JourneyTopics = ({ topics }) => {
  const { t } = useTranslation();

  return (
    <BadgeGroup className="journey-topics" color="var(--journey-accent)">
      {topics.map(topic => <Badge key={topic}>{t(topic)}</Badge>)}
    </BadgeGroup>
  );
};

const JourneyEntry = ({ entry }) => {
  const { t, language } = useTranslation();

  const topics = entry.id === 'journey_education_fatec'
    ? getFatecSkills(language, true)
    : entry.topics;

  return (
    <details className={'timeline-row '+(entry.id.startsWith('exp_')?'job-row':'study-row')}><summary>
      <span className="journey-period">{t(`${entry.id}_period`)}</span>
      <span className="timeline-heading">
        <strong>
          <i aria-hidden="true" className={entry.id.startsWith('exp_') ? 'bi bi-briefcase' : 'bi bi-mortarboard'}/>
          {t(`${entry.id}_title`)}
        </strong>
        <span className="timeline-role">{t(`${entry.id}_role`)}</span>
      </span>
      <i aria-hidden="true">+</i>
      </summary>
      {entry.id.startsWith('exp_') ? (
        <div className="journey-content" dangerouslySetInnerHTML={{ __html: t(`${entry.id}_text`) }} />
      ) : (
        <div className="journey-content">
          <p>{academicDescriptions[entry.id][language === 'en' ? 'en' : 'pt']}</p>
        </div>
      )}
      {topics?.length > 0 && <JourneyTopics topics={topics} />}
    </details>
  );
};

export default function Journey({onCertificates}){
  const {t}=useTranslation();
  const [study,setStudy]=useState(false);
  return <Section id="journey" className="timeline" titleKey="journey_title">
    <div className="line-switch">
      <button type="button" aria-pressed={!study} onClick={()=>setStudy(false)}>{t('journey_work')}</button>
      <button type="button" aria-pressed={study} onClick={()=>setStudy(true)}>{t('journey_education')}</button>
    </div>
    {(study?education:experiences).map(entry=><JourneyEntry key={entry.id} entry={entry}/>)}
    <div className="credentials"><CertificateButton onClick={onCertificates}/></div>
  </Section>;
}
