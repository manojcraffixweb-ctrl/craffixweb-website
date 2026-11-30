import "./ProjectCategories.css";

import Container from "../../common/Container/Container";
import SectionHeader from "../../common/SectionHeader/SectionHeader";

import categories from "./categoriesData";
import CategoryCard from "./CategoryCard";

function ProjectCategories() {
  return (
    <section className="project-categories">

      <Container>

        <SectionHeader
          tag="PROJECT CATEGORIES"
          title="Solutions Across Multiple Business Domains"
          description="We develop software solutions across different industries and business requirements."
        />

        <div className="categories-grid">

          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              {...category}
            />
          ))}

        </div>

      </Container>

    </section>
  );
}

export default ProjectCategories;