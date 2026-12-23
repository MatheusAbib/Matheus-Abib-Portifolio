const fatecSkills = [
    { pt: 'Java', en: 'Java', main: true },
    { pt: 'Spring Boot', en: 'Spring Boot', main: true },
    { pt: 'C#', en: 'C#', main: true },
    { pt: 'HTML', en: 'HTML' },
    { pt: 'CSS', en: 'CSS' },
    { pt: 'Bootstrap', en: 'Bootstrap' },
    { pt: 'Desenvolvimento web', en: 'Web Development', main: true },
    { pt: 'SQL', en: 'SQL', main: true },
    { pt: 'Banco de dados', en: 'Databases' },
    { pt: 'Engenharia de software', en: 'Software Engineering', main: true },
    { pt: 'Engenharia de requisitos', en: 'Requirements Engineering', main: true },
    { pt: 'UML', en: 'UML' },
    { pt: 'QA', en: 'QA', main: true },
    { pt: 'UI/UX', en: 'UI/UX', main: true },
    { pt: 'Figma', en: 'Figma' },
    { pt: 'Linux', en: 'Linux', main: true },
    { pt: 'Inteligência artificial', en: 'Artificial Intelligence', main: true },
    { pt: 'Microsoft Excel', en: 'Microsoft Excel' },
    { pt: 'VBA', en: 'VBA' },
    { pt: 'Power BI', en: 'Power BI' },
    { pt: 'Inglês', en: 'English' }
];

export const getFatecSkills = (language = 'pt', mainOnly = false) =>
    fatecSkills
        .filter(skill => !mainOnly || skill.main)
        .map(skill => skill[language] || skill.pt);