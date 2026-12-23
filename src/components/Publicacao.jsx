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


  const en=language==='en';
  return <section id="publicacao" className="sheet" aria-labelledby="paper-name">
    <SectionLabel sectionId="publicacao"/>
    <div className="section-waves-enhanced" aria-hidden="true"/>
    <div className="ed-wrap paper-layout">
      <div>
        <a className="acceptance" href={cartaUrl} target="_blank" rel="noreferrer">
          <i className="bi bi-award" aria-hidden="true"/>{en?'Accepted for publication':'Artigo aceito para publicação'}
        </a>
        <h2 id="paper-name" className="section-title">
  {language === 'en' ? 'Between technology' : 'Entre a tecnologia'}
  <em>{language === 'en' ? 'and care:' : 'e o cuidado:'}</em>
  <span>{t('publicacao_card_title').split(': ').slice(1).join(': ')}</span>
</h2>
        
        <div className="journal"><strong>Revista Perspectiva em Educação, Gestão e Tecnologia</strong><span>Fatec Itapetininga</span></div>
        
      </div>
      <div className="paper-visual">
        <a className="paper-photo" href={siteUrl} target="_blank" rel="noreferrer"><img src="/assets/img/publicacao/artigo-cientifico.png" loading="lazy" alt={t('publicacao_card_title')}/>
          <span className="paper-photo-action">
            <span><i className="bi bi-journal-text" aria-hidden="true"/> {t('publicacao_btn_site')}</span>
            <i className="bi bi-arrow-up-right" aria-hidden="true"/>
          </span>
        </a>
        <div className="paper-links">{secondaryLinks.map(link=><a key={link.href} href={link.href} target="_blank" rel="noreferrer"><i className={link.icon} aria-hidden="true"/>{t(link.translationKey)}<i className="bi bi-arrow-up-right paper-link-arrow" aria-hidden="true"/></a>)}</div>
      </div>
    </div>
  </section>;
};
export default Publicacao;
