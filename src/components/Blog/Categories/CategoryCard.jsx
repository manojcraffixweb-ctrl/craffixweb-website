function CategoryCard({
    icon: Icon,
    title,
    description,
    articles
}) {

    return (

        <div className="blog-category-card">

            <div className="blog-category-icon">
                <Icon />
            </div>

            <h3>{title}</h3>

            <p>{description}</p>

            <span className="article-count">
                {articles} Articles
            </span>

        </div>

    );

}

export default CategoryCard;