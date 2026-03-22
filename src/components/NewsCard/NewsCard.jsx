import './NewsCard.css';

function NewsCard({ article }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <article className="card">
      <img 
        src={article.urlToImage || 'https://via.placeholder.com/400x200'} 
        alt={article.title}
        className="card__image"
      />
      <div className="card__content">
        <div className="card__date">
          {formatDate(article.publishedAt)}
        </div>
        <h3 className="card__title">
          {article.title}
        </h3>
        <p className="card__text">
          {article.description}
        </p>
        <div className="card__source">
          {article.source.name}
        </div>
      </div>
      <button className="card__save-btn">
        <span className="card__save-icon"></span>
      </button>
    </article>
  );
}

export default NewsCard;
