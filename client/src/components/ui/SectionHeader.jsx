export default function SectionHeader({ badge, title, subtitle, center = false }) {
  return (
    <div className={`mb-5${center ? ' text-center' : ''}`}>
      {badge && <span className="cd-badge">{badge}</span>}
      <h2 className="cd-section-title display-font mt-1" style={{ fontSize: 'clamp(1.6rem,3.5vw,2.4rem)' }}>
        {title}
      </h2>
      {subtitle && (
        <p className={`cd-section-sub mt-2${center ? ' mx-auto' : ''}`} style={{ maxWidth: 620 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
