function CategoryCard({ icon: Icon, title, projects }) {
  return (
    <div className="category-card">

      <div className="category-icon">
        <Icon />
      </div>

      <h3>{title}</h3>

      <p>{projects}</p>

    </div>
  );
}

export default CategoryCard;