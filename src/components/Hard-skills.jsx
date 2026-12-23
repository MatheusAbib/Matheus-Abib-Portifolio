import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import Section from './shared/Section';
import Panel from './shared/Panel';

const categories = [
  { key: 'frontend', labelKey: 'skill_category_front_end', items: [
    ['React', 'logos:react', '#61dafb'],
    ['Angular', 'logos:angular-icon', '#dd0031'],
    ['Vue.js', 'logos:vue', '#42b883'],
    ['TypeScript', 'logos:typescript-icon', '#3178c6'],
    ['JavaScript', 'logos:javascript', '#f7df1e'],
    ['HTML', 'vscode-icons:file-type-html', '#e34f26'],
    ['CSS', 'simple-icons:css3', '#2983c4'],
    ['SCSS', 'logos:sass', '#cc6699']
  ] },
  { key: 'backend', labelKey: 'skill_category_back_end', items: [
    ['Java', 'logos:java', '#d38756'],
    ['Spring Boot', 'logos:spring-icon', '#6db33f'],
    ['Node.js', 'logos:nodejs-icon', '#539e43'],
    ['Express', 'simple-icons:express', 'var(--fg)']
  ] },
  { key: 'mobile', labelKey: 'skill_category_mobile', items: [
    ['Flutter', 'logos:flutter-icon', '#42a5f5'],
    ['Dart', 'logos:dart', '#168bc0']
  ] },
  { key: 'database', labelKey: 'skill_category_databases', items: [
    ['MySQL', 'logos:mysql-icon', '#327c9c'],
    ['SQL', 'mdi:database', '#8b9bc0']
  ] },
  { key: 'tools', labelKey: 'skill_category_tools', items: [
    ['Git', 'logos:git-icon', '#f05032'],
    ['Figma', 'logos:figma', '#a259ff'],
    ['Trello', 'logos:trello', '#0079bf'],
    ['Power BI', 'simple-icons:powerbi', '#e8bd26'],
    ['AWS', 'mdi:aws', '#ff9900'],
    ['Inteligência Artificial', 'mdi:robot-outline', '#a1aebc', 'tool_ai']
  ] }
];

const SkillItem = ({ item, t }) => {
  const [name, icon, color, translationKey] = item;
  return (
    <li className="inventory-skill" style={{ '--skill-color': color }}>
      <iconify-icon icon={icon} width="28" height="28" aria-hidden="true" />
      <span>{translationKey ? t(translationKey) : name}</span>
    </li>
  );
};

const SkillCategory = ({ category, index, t }) => (
  <div className="inventory-category">
    <div className="inventory-category-heading">
      <span className="inventory-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <h3>{t(category.labelKey)}</h3>
    </div>
    <ul className="inventory-items">
      {category.items.map(item => <SkillItem key={item[0]} item={item} t={t} />)}
    </ul>
  </div>
);

export const technologyCount = new Set(categories.flatMap(category =>
  category.items.map(([name]) => name.toLowerCase())
)).size;

const HardSkills = () => {
  const { t } = useTranslation();
  return (
    <Section id="skills" className="skills-section" titleKey="tech_title">
      <Panel className="skills-inventory" title={t("skills_panel_title")}>
        {categories.map((category, index) => (
          <SkillCategory key={category.key} category={category} index={index} t={t} />
        ))}
      </Panel>
    </Section>
  );
};

export default HardSkills;
