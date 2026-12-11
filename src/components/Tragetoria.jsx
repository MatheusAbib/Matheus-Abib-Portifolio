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
      "journey_topic_requirements_engineering",
      "UML", "Java", "Flutter", "Dart",
      "SQL", "Power BI", "Scrum",
      "journey_topic_software_engineering",
      "Front-end", "Back-end"
    ]
  },
  {
    id: 'journey_education_fatec',
    topics: [
      "Java", "Spring Boot", "C#",
      "journey_topic_html_and_css", "Bootstrap",
      "MySQL", "SQL", "UML",
      "journey_topic_requirements_engineering",
      "UI/UX", "Figma",
      "journey_topic_quality_assurance", "Linux",
      "journey_topic_artificial_intelligence"
    ]
  }
];

const JourneyTopics = ({ topics }) => {
  const { t } = useTranslation();

  return (
    <BadgeGroup className="journey-topics" color="var(--journey-accent)">
      {topics.map(topic => <Badge key={topic}>{t(topic)}</Badge>)}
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
