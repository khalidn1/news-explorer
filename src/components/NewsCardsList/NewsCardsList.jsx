import { useState } from 'react';
import NewsCard from '../NewsCard/NewsCard';
import './NewsCardsList.css';

function NewsCardsList() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  // Mock data for development
  const mockArticles = [
    {
      urlToImage: 'https://via.placeholder.com/400x200',
      publishedAt: '2024-01-15T10:30:00Z',
      title: 'Sample News Article Title',
      description: 'This is a sample description for a news article. It provides a brief overview of the content.',
      source: { name: 'Sample Source' },
      url: 'https://example.com',
    },
  ];

  const handleShowMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  if (!articles.length && !isLoading) {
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
        ) : (
          <>
            <div className="news__cards">
              {articles.slice(0, visibleCount).map((article, index) => (
                <NewsCard 
                  key={index} 
                  article={article}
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
