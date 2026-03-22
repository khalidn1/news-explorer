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
        <div className="card__keyword">
          {keyword}
        </div>
      )}
      <img 
        src={article.urlToImage || 'https://via.placeholder.com/400x200/f5f5f5/999999?text=No+Image'} 
        alt={article.title}
        className="card__image"
        onClick={handleCardClick}
      />
      <div className="card__content" onClick={handleCardClick}>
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
      {showRemoveButton ? (
        <button 
          className="card__remove-btn"
          onClick={handleRemoveClick}
          aria-label="Remove from saved"
        >
          <span className="card__remove-icon"></span>
        </button>
      ) : (
        <button 
          className={`card__save-btn ${isSaved ? 'card__save-btn_active' : ''}`}
          onClick={handleSaveClick}
          disabled={isSaved}
          aria-label={isSaved ? "Already saved" : "Save article"}
        >
          <span className="card__save-icon"></span>
        </button>
      )}
      {isSaved && !showRemoveButton && (
        <div className="card__save-tooltip">
          Sign in to save articles
        </div>
      )}
    </article>
  );
}

export default NewsCard;
