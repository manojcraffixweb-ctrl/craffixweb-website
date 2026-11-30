import { FaTimes } from "react-icons/fa";
import "./LatestArticles.css";

import Container from "../../common/Container/Container";
import SectionHeader from "../../common/SectionHeader/SectionHeader";

import articles from "./articlesData";
import ArticleCard from "./ArticleCard";

const CATEGORY_TABS = [
  "All Articles",
  "Web Development",
  "Artificial Intelligence",
  "UI/UX Design",
  "Digital Marketing",
  "Business",
  "Case Study"
];

function LatestArticles({
  searchQuery = "",
  selectedTopic = "All Insights",
  onSelectTopic
}) {
  // Determine active tab
  const activeTab =
    selectedTopic && selectedTopic !== "All Insights"
      ? selectedTopic
      : "All Articles";

  const handleTabClick = (tab) => {
    if (onSelectTopic) {
      if (tab === "All Articles") {
        onSelectTopic("All Insights");
      } else {
        onSelectTopic(tab);
      }
    }
  };

  // Filter logic
  const filteredArticles = articles.filter((article) => {
    // 1. Topic/Category filtering
    let matchesTopic = true;
    if (activeTab !== "All Articles") {
      const topicNorm = activeTab.toLowerCase();
      const catNorm = (article.category || "").toLowerCase();

      if (topicNorm.includes("web")) {
        matchesTopic = catNorm.includes("web");
      } else if (topicNorm.includes("artificial") || topicNorm.includes("ai")) {
        matchesTopic = catNorm.includes("artificial") || catNorm.includes("ai");
      } else if (topicNorm.includes("ui") || topicNorm.includes("ux")) {
        matchesTopic = catNorm.includes("ui") || catNorm.includes("ux");
      } else if (topicNorm.includes("marketing")) {
        matchesTopic = catNorm.includes("marketing");
      } else if (topicNorm.includes("business")) {
        matchesTopic =
          catNorm.includes("business") || catNorm.includes("case study");
      } else if (topicNorm.includes("case")) {
        matchesTopic = catNorm.includes("case");
      } else if (topicNorm.includes("cloud")) {
        matchesTopic = catNorm.includes("cloud") || catNorm.includes("web");
      } else {
        matchesTopic = catNorm.includes(topicNorm);
      }
    }

    if (!matchesTopic) return false;

    // 2. Search query filtering
    if (searchQuery && searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      const titleMatch = (article.title || "").toLowerCase().includes(query);
      const descMatch = (article.description || "")
        .toLowerCase()
        .includes(query);
      const catMatch = (article.category || "").toLowerCase().includes(query);
      return titleMatch || descMatch || catMatch;
    }

    return true;
  });

  return (
    <section className="latest-articles" id="articles-section">
      <Container>
        <div className="latest-articles-top">
          <SectionHeader
            tag="LATEST ARTICLES"
            title="Explore All Insights"
            description="Stay updated with practical perspectives on software engineering, AI, UI/UX design, cloud and digital transformation."
          />

          {/* Category Filter Chips / Tabs */}
          <div className="category-filter-bar">
            {CATEGORY_TABS.map((tab) => {
              const isSelected =
                activeTab === tab ||
                (tab === "UI/UX Design" && activeTab === "UI/UX") ||
                (tab === "Artificial Intelligence" &&
                  activeTab === "AI & Automation");

              return (
                <button
                  key={tab}
                  type="button"
                  className={`category-tab-btn ${isSelected ? "active" : ""}`}
                  onClick={() => handleTabClick(tab)}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Active Filter Indicator if Search is active */}
          {searchQuery && searchQuery.trim() && (
            <div className="active-search-indicator">
              <span>
                Filtering by keyword: <strong>"{searchQuery}"</strong>
              </span>
              <button
                type="button"
                className="clear-indicator-btn"
                onClick={() => onSelectTopic && onSelectTopic("All Insights")}
              >
                <FaTimes />
              </button>
            </div>
          )}
        </div>

        {/* 3-Column Desktop, 2-Column Tablet, 1-Column Mobile Grid */}
        <div className="articles-grid">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))
          ) : (
            <div className="no-articles-found">
              <h3>No articles found</h3>
              <p>
                We couldn't find any articles matching your search criteria. Try
                clearing your search or selecting another category.
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

export default LatestArticles;
