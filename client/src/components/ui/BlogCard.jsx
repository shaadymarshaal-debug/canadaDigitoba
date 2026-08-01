export default function BlogCard({ category, title, excerpt, date }) {
  return (
    <div className="cd-blog-card d-flex flex-column gap-2 h-100">
      <div className="cd-blog-cat">{category}</div>
      <div className="cd-blog-title">{title}</div>
      <p className="cd-blog-desc flex-grow-1 mb-0">{excerpt}</p>
      <div className="d-flex justify-content-between align-items-center pt-2 border-top">
        <span className="cd-blog-date">{date}</span>
        <span className="cd-blog-read">Read More →</span>
      </div>
    </div>
  );
}
