import { useState } from "react";
import BlogHero from "../../components/Blog/BlogHero/BlogHero";
import FeaturedArticle from "../../components/Blog/FeaturedArticle/FeaturedArticle.jsx";
import LatestArticles from "../../components/Blog/LatestArticles/LatestArticles";
import Newsletter from "../../components/Blog/Newsletter/Newsletter";
import BlogFAQ from "../../components/Blog/BlogFAQ/BlogFAQ";

function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All Insights");

  return (
    <>
      <BlogHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedTopic={selectedTopic}
        onSelectTopic={setSelectedTopic}
      />
      <FeaturedArticle />
      <LatestArticles
        searchQuery={searchQuery}
        selectedTopic={selectedTopic}
        onSelectTopic={setSelectedTopic}
      />
      <Newsletter />
      <BlogFAQ />
    </>
  );
}

export default Blog;
