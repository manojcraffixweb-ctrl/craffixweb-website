import "./FeaturedArticle.css";
import { FaArrowRight, FaClock, FaCalendarAlt } from "react-icons/fa";
import Container from "../../common/Container/Container";
import article from "./featuredArticle";
import articles from "../LatestArticles/articlesData";

function FeaturedArticle() {
  // 4 recent posts from real articles data
  const recentPosts = [
    {
      id: articles[0]?.id || 1,
      image: articles[0]?.image,
      title: "React Best Practices for Modern Web Development",
      category: "Web Development",
      date: "July 24, 2026",
      readTime: "6 min read"
    },
    {
      id: articles[1]?.id || 2,
      image: articles[1]?.image,
      title: "How AI Automation Improves Business Productivity",
      category: "Artificial Intelligence",
      date: "July 21, 2026",
      readTime: "7 min read"
    },
    {
      id: articles[3]?.id || 4,
      image: articles[3]?.image,
      title: "Modern UI/UX Design Principles for Better User Experiences",
      category: "UI/UX Design",
      date: "July 18, 2026",
      readTime: "6 min read"
    },
    {
      id: articles[4]?.id || 5,
      image: articles[4]?.image,
      title: "Cloud Computing and Its Role in Digital Transformation",
      category: "Cloud Technologies",
      date: "July 15, 2026",
      readTime: "8 min read"
    }
  ];

  const scrollToArticles = () => {
    const target = document.querySelector(".latest-articles");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="featured-editorial-section">
      <Container>
        <div className="editorial-layout-grid">
          {/* ==========================================================
              LEFT SIDE: FEATURED ARTICLE (~65% WIDTH)
          ========================================================== */}
          <div className="featured-primary-col">
            <article
              className="featured-main-card"
              onClick={scrollToArticles}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") scrollToArticles();
              }}
              aria-label={`Read featured article: ${article.title}`}
            >
              <div className="featured-cover-wrapper">
                <img
                  src={article.image}
                  alt={article.title}
                  className="featured-cover-img"
                  loading="lazy"
                />
                <span className="featured-category-badge">
                  {article.category || "Artificial Intelligence"}
                </span>
              </div>

              <div className="featured-card-body">
                <h2 className="featured-article-title">
                  {article.title ||
                    "How Artificial Intelligence is Transforming Modern Businesses"}
                </h2>

                <p className="featured-article-desc">
                  {article.description ||
                    "Discover how AI is transforming modern businesses through automation, intelligent decision-making, customer experience and operational efficiency."}
                </p>

                <div className="featured-meta-bar">
                  <div className="meta-info-items">
                    <span className="meta-tag-item">
                      <FaCalendarAlt className="meta-ico" />
                      {article.date || "July 2026"}
                    </span>
                    <span className="meta-sep">•</span>
                    <span className="meta-tag-item">
                      <FaClock className="meta-ico" />
                      {article.readTime || "8 min read"}
                    </span>
                  </div>

                  <span className="read-article-link">
                    <span>Read Article</span>
                    <FaArrowRight className="read-arrow-ico" />
                  </span>
                </div>
              </div>
            </article>
          </div>

          {/* ==========================================================
              RIGHT SIDE: RECENT POSTS SIDEBAR (~35% WIDTH)
          ========================================================== */}
          <aside className="recent-posts-col">
            <div className="recent-posts-header">
              <h3 className="recent-sidebar-title">Recent Posts</h3>
              <div className="recent-header-line" aria-hidden="true" />
            </div>

            <div className="recent-posts-list">
              {recentPosts.map((post) => (
                <div
                  key={post.id}
                  className="recent-post-entry"
                  onClick={scrollToArticles}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") scrollToArticles();
                  }}
                  aria-label={`Read post: ${post.title}`}
                >
                  <div className="recent-thumb-wrapper">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="recent-thumb-img"
                      loading="lazy"
                    />
                  </div>

                  <div className="recent-post-content">
                    <span className="recent-category-tag">{post.category}</span>
                    <h4 className="recent-post-title">{post.title}</h4>
                    <div className="recent-post-meta">
                      <span className="recent-date">{post.date}</span>
                      <span className="recent-sep">•</span>
                      <span className="recent-time">{post.readTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

export default FeaturedArticle;
