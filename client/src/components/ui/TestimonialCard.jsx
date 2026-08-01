export default function TestimonialCard({ name, country, type, text, rating = 5 }) {
  return (
    <div className="cd-testi-card d-flex flex-column gap-3 h-100">
      <div className="cd-stars">{'★'.repeat(rating)}</div>
      <p className="cd-testi-text flex-grow-1">"{text}"</p>
      <div className="d-flex align-items-center gap-2">
        <div className="cd-avatar">{name[0]}</div>
        <div>
          <div className="cd-author-name">{name}</div>
          <div className="cd-author-meta">{country} · {type}</div>
        </div>
      </div>
    </div>
  );
}
