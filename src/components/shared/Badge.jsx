import '../../styles/components/badge.css';

export const BadgeGroup = ({ children, color, className = '' }) => (
  <ul className={`portfolio-badge-group ${className}`.trim()} style={color ? { '--badge-color': color } : undefined}>
    {children}
  </ul>
);

const Badge = ({ children }) => (
  <li className="portfolio-badge">{children}</li>
);

export default Badge;
