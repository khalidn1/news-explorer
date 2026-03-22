import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [articles, setArticles] = useState([]);
  const [savedArticles, setSavedArticles] = useState(() => {
    const saved = localStorage.getItem('savedArticles');
    return saved ? JSON.parse(saved) : [];
  });
  const [isLoading, setIsLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [currentKeyword, setCurrentKeyword] = useState('');

  const saveArticle = (article) => {
    const newSavedArticles = [...savedArticles, { ...article, id: Date.now() }];
    setSavedArticles(newSavedArticles);
    localStorage.setItem('savedArticles', JSON.stringify(newSavedArticles));
  };

  const removeArticle = (articleId) => {
    const newSavedArticles = savedArticles.filter(article => article.id !== articleId);
    setSavedArticles(newSavedArticles);
    localStorage.setItem('savedArticles', JSON.stringify(newSavedArticles));
  };

  const isArticleSaved = (article) => {
    return savedArticles.some(saved => 
      saved.title === article.title && saved.url === article.url
    );
  };

  const value = {
    articles,
    setArticles,
    savedArticles,
    saveArticle,
    removeArticle,
    isArticleSaved,
    isLoading,
    setIsLoading,
    searchError,
    setSearchError,
    hasSearched,
    setHasSearched,
    currentKeyword,
    setCurrentKeyword,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
