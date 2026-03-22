import { useApp } from '../../contexts/AppContext';
import NewsCard from '../NewsCard/NewsCard';
import './SavedNews.css';

function SavedNews() {
  const { savedArticles, removeArticle } = useApp();

  // Get unique keywords from saved articles
  const getKeywords = () => {
    const keywords = savedArticles.map(article => article.keyword).filter(Boolean);
    const uniqueKeywords = [...new Set(keywords)];
    return uniqueKeywords;
  };

  const keywords = getKeywords();
  const keywordsText = keywords.length > 0 
    ? keywords.slice(0, 2).join(', ') + (keywords.length > 2 ? `, and ${keywords.length - 2} other${keywords.length - 2 > 1 ? 's' : ''}` : '')
    : '';

  return (
    <main className="saved-news">
      <section className="saved-news__header">
        <div className="saved-news__container">
          <p className="saved-news__greeting">Saved articles</p>
          <h1 className="saved-news__title">
            Elise, you have {savedArticles.length} saved article{savedArticles.length !== 1 ? 's' : ''}
          </h1>
          {keywords.length > 0 && (
            <p className="saved-news__keywords">
              By keywords: <span className="saved-news__keywords-list">{keywordsText}</span>
            </p>
          )}
        </div>
      </section>
      <section className="saved-news__content">
        <div className="saved-news__container">
          <div className="saved-news__cards">
            {savedArticles.length === 0 ? (
              <p className="saved-news__placeholder">No saved articles yet.</p>
            ) : (
              savedArticles.map((article) => (
                <NewsCard 
                  key={article.id} 
                  article={article}
                  keyword={article.keyword}
                  showRemoveButton={true}
                  onRemove={removeArticle}
                />
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default SavedNews;
