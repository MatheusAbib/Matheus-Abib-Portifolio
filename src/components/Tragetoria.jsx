import { useTranslation } from '../hooks/useTranslation';
import Section from './shared/Section';
import Badge, { BadgeGroup } from './shared/Badge';
import Panel from './shared/Panel';

const experiences = [
  { id: 'exp_2', active: true },
  { id: 'exp_1' }
];

const education = [
  {
    id: 'journey_education_umc',
    active: true,
    topics: [
      ['Engenharia de requisitos', 'Requirements engineering'],
      ['UML', 'UML'], ['Java', 'Java'], ['Flutter', 'Flutter'], ['Dart', 'Dart'],
      ['SQL', 'SQL'], ['Power BI', 'Power BI'], ['Scrum', 'Scrum'],
      ['Engenharia de software', 'Software engineering'],
      ['Front-end', 'Front-end'], ['Back-end', 'Back-end']
    ]
  },
  {
    id: 'journey_education_fatec',
    topics: [
      ['Java', 'Java'], ['Spring Boot', 'Spring Boot'], ['C#', 'C#'],
      ['HTML e CSS', 'HTML and CSS'], ['Bootstrap', 'Bootstrap'],
      ['MySQL', 'MySQL'], ['SQL', 'SQL'], ['UML', 'UML'],
      ['Engenharia de requisitos', 'Requirements engineering'],
      ['UI/UX', 'UI/UX'], ['Figma', 'Figma'],
      ['Controle de qualidade', 'Quality assurance'], ['Linux', 'Linux'],
      ['Inteligência artificial', 'Artificial intelligence']
    ]
  }
];

const JourneyTopics = ({ topics }) => {
  const { language } = useTranslation();

  return (
    <BadgeGroup className="journey-topics" color="var(--journey-accent)">
      {topics.map(([pt, en]) => <Badge key={pt}>{language === 'en' ? en : pt}</Badge>)}
    </BadgeGroup>
  );
};

const JourneyEntry = ({ entry }) => {
  const { t } = useTranslation();

  return (
    <article className={`journey-entry${entry.active ? ' journey-entry-active' : ''}`}>
      <span className="journey-period">{t(`${entry.id}_period`)}</span>
      <h4>{t(`${entry.id}_title`)}</h4>
      <p className="journey-role">{t(`${entry.id}_role`)}</p>
      <div className="journey-content" dangerouslySetInnerHTML={{ __html: t(`${entry.id}_text`) }} />
      {entry.topics?.length > 0 && <JourneyTopics topics={entry.topics} />}
    </article>
  );
};

const JourneyColumn = ({ titleKey, entries, type }) => {
  const { t } = useTranslation();

  return (
    <Panel className={`journey-column journey-column-${type}`} data-aos="fade-up" title={t(titleKey)}>
      <div className="journey-column-body">
        <div className="journey-entries">
          {entries.map(entry => <JourneyEntry key={entry.id} entry={entry} />)}
        </div>
      </div>
    </Panel>
  );
};

const Journey = () => (
  <Section id="journey" className="journey-section" titleKey="journey_title" decoration={<div className="section-waves-enhanced" aria-hidden="true" />}>
    <div className="journey-layout">
      <JourneyColumn titleKey="journey_work" entries={experiences} type="work" />
      <JourneyColumn titleKey="journey_education" entries={education} type="education" />
    </div>
  </Section>
);

export default Journey;
