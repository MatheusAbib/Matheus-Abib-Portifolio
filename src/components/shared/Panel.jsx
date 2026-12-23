import React from 'react';

const Panel = ({ as: Tag = 'div', className = '', children, title, titleId, headerAction, showHeader = true, ...props }) => (
  <Tag className={`portfolio-panel ${className}`.trim()} {...props}>
    {showHeader && <div className={`portfolio-panel-top${title ? ' portfolio-panel-top-titled' : ''}`}>
      {title && <h3 className="portfolio-panel-title" id={titleId}>{title}</h3>}
      {headerAction && <div className="portfolio-panel-header-action">{headerAction}</div>}
      <span aria-hidden="true" />
    </div>}
    {children}
  </Tag>
);

export default Panel;