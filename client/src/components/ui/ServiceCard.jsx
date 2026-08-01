import { Link } from 'react-router-dom';

export default function ServiceCard({ icon, title, desc, to = '/immigration' }) {
  return (
    <Link to={to} className="cd-service-card h-100">
      <span className="cd-service-icon">{icon}</span>
      <div className="cd-service-title">{title}</div>
      <p className="cd-service-desc mb-0">{desc}</p>
      <span className="cd-service-arrow">Learn more →</span>
    </Link>
  );
}
