import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import newsApi from '../../utils/NewsApi';
import './SearchForm.css';

function SearchForm() {
  const [keyword, setKeyword] = useState('');
  const [validationError, setValidationError] = useState('');
  const { 
    setArticles, 
    setIsLoading, 
    setSearchError, 
    setHasSearched,
    setCurrentKeyword 
  } = useApp();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setValidationError('');
    
    if (!keyword.trim()) {
      setValidationError('Please enter a keyword');
      return;
    }

    setIsLoading(true);
    setSearchError('');
    setCurrentKeyword(keyword);
    
    try {
      const data = await newsApi.searchNews(keyword);
      setArticles(data.articles || []);
      setHasSearched(true);
    } catch (error) {
      console.error('Search error:', error);
      if (error === 'Please enter a keyword') {
        setValidationError(error);
      } else {
        setSearchError('Sorry, something went wrong during the request. Please try again later.');
      }
      setArticles([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setKeyword(e.target.value);
    if (validationError) {
      setValidationError('');
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit} role="search">
      <label htmlFor="search-input" className="visually-hidden">
        Search for news articles
      </label>
      <input
        id="search-input"
        className={`search-form__input ${validationError ? 'search-form__input_error' : ''}`}
        type="text"
        placeholder="Enter topic"
        value={keyword}
        onChange={handleInputChange}
        required
        minLength={2}
        maxLength={100}
        aria-describedby="search-hint"
        aria-invalid={validationError ? 'true' : 'false'}
      />
      {validationError && (
        <span className="search-form__error" role="alert">
          {validationError}
        </span>
      )}
      <span id="search-hint" className="visually-hidden">
        Enter a keyword to search for news articles from the last week
      </span>
      <button className="search-form__button" type="submit" disabled={!keyword.trim()}>
        Search
      </button>
    </form>
  );
}

export default SearchForm;
