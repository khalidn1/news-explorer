import { useApp } from '../../contexts/AppContext';
import './NewsCard.css';

function NewsCard({ article, keyword, showRemoveButton = false, onRemove }) {
  const { saveArticle, isArticleSaved } = useApp();
  const isSaved = isArticleSaved(article);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleSaveClick = () => {
    if (!isSaved) {
      saveArticle({ ...article, keyword });
    }
  };

  const handleRemoveClick = () => {
    if (onRemove) {
      onRemove(article.id);
    }
  };

  const handleCardClick = () => {
    window.open(article.url, '_blank');
  };

  return (
    <article className="card">
      {keyword && (
        <span className="card__keyword">
          {keyword}
        </span>
      )}
      <img 
        src={article.urlToImage || 'https://via.placeholder.com/400x200/f5f5f5/999999?text=No+Image'} 
        alt={article.title || 'News article image'}
        className="card__image"
        onClick={handleCardClick}
        loading="lazy"
      />
      <div className="card__content" onClick={handleCardClick}>
        <time className="card__date" dateTime={article.publishedAt}>
          {formatDate(article.publishedAt)}
        </time>
        <h3 className="card__title">
          {article.title}
        </h3>
        <p className="card__text">
          {article.description}
        </p>
        <footer className="card__source">
          {article.source.name}
        </footer>
      </div>
      {showRemoveButton ? (
        <button 
          className="card__remove-btn"
          onClick={handleRemoveClick}
          aria-label="Remove from saved articles"
          type="button"
        >
          <span className="card__remove-icon" aria-hidden="true"></span>
        </button>
      ) : (
        <button 
          className={`card__save-btn ${isSaved ? 'card__save-btn_active' : ''}`}
          onClick={handleSaveClick}
          disabled={isSaved}
          aria-label={isSaved ? "Already saved" : "Save article"}
          type="button"
        >
          <span className="card__save-icon" aria-hidden="true"></span>
        </button>
      )}
      {isSaved && !showRemoveButton && (
        <div className="card__save-tooltip" role="tooltip">
          Sign in to save articles
        </div>
      )}
    </article>
  );
}

export default NewsCard;
