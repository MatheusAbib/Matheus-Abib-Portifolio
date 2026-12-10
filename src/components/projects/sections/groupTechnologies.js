const groups = [
  { title: { pt: 'Front-end', en: 'Front-end' }, icon: 'bi-window', color: '#8ba9bb', match: /^(angular|react|typescript|javascript|html|css|scss)$/i },
  { title: { pt: 'Back-end', en: 'Back-end' }, icon: 'bi-server', color: '#a7aa63', match: /^(java|spring\s?boot|node\.?js|express)$/i },
  { title: { pt: 'Mobile', en: 'Mobile' }, icon: 'bi-phone', color: '#8ba9bb', match: /^(flutter|dart)$/i },
  { title: { pt: 'Banco de dados', en: 'Database' }, icon: 'bi-database', color: '#d4b84c', match: /^(mysql|sql)$/i },
  { title: { pt: 'APIs e integrações', en: 'APIs and integrations' }, icon: 'bi-plug', color: '#bd8e6d', match: /api/i },
  { title: { pt: 'Bibliotecas', en: 'Libraries' }, icon: 'bi-box', color: '#a56f77', match: /^(gsap|charts)$/i },
  { title: { pt: 'Ferramentas', en: 'Tools' }, icon: 'bi-tools', color: '#bd8e6d', match: /^(figma|power bi|git)$/i },
  { title: { pt: 'Outros', en: 'Other' }, icon: 'bi-code-slash', color: '#a7aa63', match: /./ }
];

export function groupTechnologies(tags) {
  const result = groups.map(({ match, ...group }) => ({ ...group, items: [] }));
  tags.forEach(tag => {
    const index = groups.findIndex(group => group.match.test(tag));
    if (index >= 0) result[index].items.push(tag);
  });
  return result.filter(group => group.items.length);
}