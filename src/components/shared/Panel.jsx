import React from 'react';

const Panel = ({ as: Tag = 'div', className = '', children, title, titleId, ...props }) => (
  <Tag className={`portfolio-panel ${className}`.trim()} {...props}>
    <div className={`portfolio-panel-top${title ? ' portfolio-panel-top-titled' : ''}`}>
      {title && <h3 className="portfolio-panel-title" id={titleId}>{title}</h3>}
      <span aria-hidden="true" />
    </div>
    {children}
  </Tag>
);

export default Panel;
