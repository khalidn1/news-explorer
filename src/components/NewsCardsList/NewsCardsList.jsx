import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import NewsCard from '../NewsCard/NewsCard';
import './NewsCardsList.css';

function NewsCardsList() {
  const { articles, isLoading, searchError, hasSearched, currentKeyword } = useApp();
  const [visibleCount, setVisibleCount] = useState(3);

  const handleShowMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  if (!hasSearched) {
    return null; // Don't show anything when no search has been made
  }

  return (
    <section className="news">
      <div className="news__container">
        <h2 className="news__title">Search results</h2>
        {isLoading ? (
          <div className="news__preloader">
            <div className="preloader"></div>
            <p>Searching for news...</p>
          </div>
        ) : searchError ? (
          <div className="news__error">
            <div className="news__error-icon"></div>
            <h3 className="news__error-title">Sorry, something went wrong during the request.</h3>
            <p className="news__error-text">
              There may be a connection issue or the server may be down. Please try again later.
            </p>
          </div>
        ) : articles.length === 0 ? (
          <div className="news__not-found">
            <div className="news__not-found-icon"></div>
            <h3 className="news__not-found-title">Nothing found</h3>
            <p className="news__not-found-text">
              Sorry, but nothing matched your search terms.
            </p>
          </div>
        ) : (
          <>
            <div className="news__cards">
              {articles.slice(0, visibleCount).map((article, index) => (
                <NewsCard 
                  key={index} 
                  article={article}
                  keyword={currentKeyword}
                />
              ))}
            </div>
            {articles.length > visibleCount && (
              <button 
                className="news__show-more"
                onClick={handleShowMore}
              >
                Show more
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default NewsCardsList;
