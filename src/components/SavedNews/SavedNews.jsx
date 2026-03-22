import './SavedNews.css';

function SavedNews() {
  return (
    <main className="saved-news">
      <section className="saved-news__header">
        <div className="saved-news__container">
          <p className="saved-news__greeting">Saved articles</p>
          <h1 className="saved-news__title">
            Elise, you have 5 saved articles
          </h1>
          <p className="saved-news__keywords">
            By keywords: <span className="saved-news__keywords-list">Nature, Yellowstone, and 2 other</span>
          </p>
        </div>
      </section>
      <section className="saved-news__content">
        <div className="saved-news__container">
          <div className="saved-news__cards">
            {/* Saved articles will be displayed here */}
            <p className="saved-news__placeholder">No saved articles yet.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default SavedNews;
