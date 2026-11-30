import { FaArrowRight, FaClock, FaCalendarAlt } from "react-icons/fa";

function ArticleCard({
  image,
  category,
  title,
  description,
  author: _author,
  date,
  readTime
}) {
  return (
    <article className="article-card">
      <div className="article-image">
        <img src={image} alt={title} className="article-img" loading="lazy" />
        <div className="article-overlay" aria-hidden="true" />
        <span className="article-image-label">{category}</span>
      </div>

      <div className="article-content">
        <div className="article-category-row">
          <span className="article-category">{category}</span>
        </div>

        <h3 className="article-title">{title}</h3>

        <p className="article-description">{description}</p>

        <div className="article-footer-meta">
          <div className="article-meta-tags">
            <span className="meta-subitem">
              <FaCalendarAlt className="meta-icon" />
              {date}
            </span>
            <span className="meta-separator">•</span>
            <span className="meta-subitem">
              <FaClock className="meta-icon" />
              {readTime}
            </span>
          </div>

          <span className="article-read-more">
            <span>Read Article</span>
            <FaArrowRight className="read-more-arrow" />
          </span>
        </div>
      </div>
    </article>
  );
}

export default ArticleCard;
