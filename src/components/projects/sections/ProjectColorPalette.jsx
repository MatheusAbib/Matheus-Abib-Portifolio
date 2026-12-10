import React, { useState } from 'react';
import Panel from '../../shared/Panel';
import { useTranslation } from '../../../hooks/useTranslation';
import { localized } from './localized';

export default function ProjectColorPalette({ groups }) {
  const { t, language } = useTranslation();
  const [copied, setCopied] = useState('');
  return <Panel title={t('project_detail_palette')} className="project-palette">{groups.map((group, i) => <div className="project-palette-group" key={i}><h4>{localized(group.title, language)}</h4><div className="project-palette-grid">{group.colors.map((color, j) => <button type="button" key={j} className="project-palette-color" onClick={async () => { try { await navigator.clipboard.writeText(color.hex); setCopied(color.hex); } catch { setCopied(''); } }}><span className="project-palette-swatch" style={{ backgroundColor: color.hex }} /><strong>{localized(color.title, language)}</strong><span>{color.hex} <i className={`bi ${copied === color.hex ? 'bi-check-lg' : 'bi-copy'}`} aria-hidden="true" /></span></button>)}</div></div>)}</Panel>;
}