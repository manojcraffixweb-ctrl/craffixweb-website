function HighlightItem({ icon: Icon, title, description }) {
    return (
        <div className="highlight-item">

            <div className="highlight-icon">
                <Icon />
            </div>

            <div className="highlight-content">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>

        </div>
    );
}

export default HighlightItem;