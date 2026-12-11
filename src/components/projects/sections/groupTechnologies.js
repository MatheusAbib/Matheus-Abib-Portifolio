const groups = [
  { title: { translationKey: 'technology_group_front_end' }, icon: 'bi-window', color: '#8ba9bb', match: /^(angular|react|typescript|javascript|html|css|scss)$/i },
  { title: { translationKey: 'technology_group_back_end' }, icon: 'bi-server', color: '#a7aa63', match: /^(java|spring\s?boot|node\.?js|express)$/i },
  { title: { translationKey: 'technology_group_mobile' }, icon: 'bi-phone', color: '#8ba9bb', match: /^(flutter|dart)$/i },
  { title: { translationKey: 'technology_group_banco_de_dados' }, icon: 'bi-database', color: '#d4b84c', match: /^(mysql|sql)$/i },
  { title: { translationKey: 'technology_group_apis_e_integracoes' }, icon: 'bi-plug', color: '#bd8e6d', match: /api/i },
  { title: { translationKey: 'technology_group_bibliotecas' }, icon: 'bi-box', color: '#a56f77', match: /^(gsap|charts)$/i },
  { title: { translationKey: 'technology_group_ferramentas' }, icon: 'bi-tools', color: '#bd8e6d', match: /^(figma|power bi|git)$/i },
  { title: { translationKey: 'technology_group_outros' }, icon: 'bi-code-slash', color: '#a7aa63', match: /./ }
];

export function groupTechnologies(tags) {
  const result = groups.map(({ match, ...group }) => ({ ...group, items: [] }));
  tags.forEach(tag => {
    const index = groups.findIndex(group => group.match.test(tag));
    if (index >= 0) result[index].items.push(tag);
  });
  return result.filter(group => group.items.length);
}
