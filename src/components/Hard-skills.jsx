import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import Section from './shared/Section';
import Panel from './shared/Panel';

const categories = [
  { key: 'frontend', label: 'Front-end', items: [
    ['Angular', 'logos:angular-icon', '#dd0031'],
    ['React', 'logos:react', '#61dafb'],
    ['TypeScript', 'logos:typescript-icon', '#3178c6'],
    ['JavaScript', 'logos:javascript', '#f7df1e'],
    ['HTML', 'vscode-icons:file-type-html', '#e34f26'],
    ['CSS', 'simple-icons:css3', '#2983c4'],
    ['SCSS', 'logos:sass', '#cc6699']
  ] },
  { key: 'backend', label: 'Back-end', items: [
    ['Java', 'logos:java', '#d38756'],
    ['Spring Boot', 'logos:spring-icon', '#6db33f'],
    ['Node.js', 'logos:nodejs-icon', '#539e43'],
    ['Express', 'simple-icons:express', 'var(--fg)']
  ] },
  { key: 'mobile', label: 'Mobile', items: [
    ['Flutter', 'logos:flutter-icon', '#42a5f5'],
    ['Dart', 'logos:dart', '#168bc0']
  ] },
  { key: 'database', label: 'Banco de dados', english: 'Databases', items: [
    ['MySQL', 'logos:mysql-icon', '#327c9c'],
    ['SQL', 'mdi:database', '#8b9bc0']
  ] },
  { key: 'tools', label: 'Ferramentas', english: 'Tools', items: [
    ['Git', 'logos:git-icon', '#f05032'],
    ['Figma', 'logos:figma', '#a259ff'],
    ['Trello', 'logos:trello', '#0079bf'],
    ['Power BI', 'simple-icons:powerbi', '#e8bd26'],
    ['Inteligência Artificial', 'mdi:robot-outline', '#a1aebc', 'tool_ai']
  ] }
];

const SkillItem = ({ item, t }) => {
  const [name, icon, color, translationKey] = item;
  return (
    <li className="inventory-skill" style={{ '--skill-color': color }}>
      <iconify-icon icon={icon} width="36" height="36" aria-hidden="true" />
      <span>{translationKey ? t(translationKey) : name}</span>
    </li>
  );
};

const SkillCategory = ({ category, index, t, language }) => (
  <div className="inventory-category">
    <div className="inventory-category-heading">
      <span className="inventory-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <h3>{language === 'en' && category.english ? category.english : category.label}</h3>
    </div>
    <ul className="inventory-items">
      {category.items.map(item => <SkillItem key={item[0]} item={item} t={t} />)}
    </ul>
  </div>
);

const HardSkills = () => {
  const { t, language } = useTranslation();
  return (
    <Section id="skills" className="skills-section" titleKey="tech_title">
      <Panel className="skills-inventory" data-aos="fade-up">
        {categories.map((category, index) => (
          <SkillCategory key={category.key} category={category} index={index} t={t} language={language} />
        ))}
      </Panel>
    </Section>
  );
};

export default HardSkills;
