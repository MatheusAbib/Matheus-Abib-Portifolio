import SectionLabel from '../services/SectionLabel';
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';



const Publicacao = () => {
  const { t, language } = useTranslation();

  const pdfUrl =
    'https://matheusabib.github.io/ArtigoCientifico-Saude-Digital/docs/Artigo-Cientifico.pdf';

  const siteUrl =
    'https://matheusabib.github.io/ArtigoCientifico-Saude-Digital/';

  const cartaUrl =
    'https://matheusabib.github.io/ArtigoCientifico-Saude-Digital/docs/DECLARACAO_ACEITE.pdf';

  const revistaUrl =
    'https://perspectiva.fatecitapetininga.edu.br/';

  const secondaryLinks = [
    {
      href: pdfUrl,
      icon: 'bi bi-file-earmark-pdf',
      translationKey: 'publicacao_btn_pdf'
    },
    {
      href: cartaUrl,
      icon: 'bi bi-envelope-check',
      translationKey: 'publicacao_btn_carta'
    },
    {
      href: revistaUrl,
      icon: 'bi bi-journal-bookmark',
      translationKey: 'publicacao_btn_revista'
    }
  ];

  const [name,subject]=t('publicacao_card_title').split(': ');
  const en=language==='en';
  return <section id="publicacao" className="sheet" aria-labelledby="paper-name">
    <SectionLabel sectionId="publicacao"/>
    <div className="section-waves-enhanced" aria-hidden="true"/>
    <div className="ed-wrap paper-layout">
      <div>
        <a className="acceptance" href={cartaUrl} target="_blank" rel="noreferrer">
          <i className="bi bi-award" aria-hidden="true"/>{en?'Accepted for publication':'Artigo aceito para publicação'}
        </a>
        <h2 id="paper-name" className="section-title">{name}</h2>
        <p>{subject && subject.charAt(0).toUpperCase()+subject.slice(1)}.</p>
        <div className="journal"><strong>Revista Perspectiva em Educação, Gestão e Tecnologia</strong><span>Fatec Itapetininga</span></div>
        <a className="ed-button" href={siteUrl} target="_blank" rel="noreferrer">{t('publicacao_btn_site')} ↗</a>
      </div>
      <div className="paper-visual">
        <a className="paper-photo" href={siteUrl} target="_blank" rel="noreferrer"><img src="/assets/img/publicacao/artigo-cientifico.png" loading="lazy" alt={t('publicacao_card_title')}/></a>
        <div className="paper-links">{secondaryLinks.map(link=><a key={link.href} href={link.href} target="_blank" rel="noreferrer"><i className={link.icon} aria-hidden="true"/>{t(link.translationKey)}</a>)}</div>
      </div>
    </div>
  </section>;
};
export default Publicacao;
