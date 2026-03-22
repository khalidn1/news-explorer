import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import newsApi from '../../utils/NewsApi';
import './SearchForm.css';

function SearchForm() {
  const [keyword, setKeyword] = useState('');
  const { 
    setArticles, 
    setIsLoading, 
    setSearchError, 
    setHasSearched,
    setCurrentKeyword 
  } = useApp();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    setIsLoading(true);
    setSearchError('');
    setCurrentKeyword(keyword);
    
    try {
      const data = await newsApi.searchNews(keyword);
      setArticles(data.articles || []);
      setHasSearched(true);
    } catch (error) {
      console.error('Search error:', error);
      setSearchError('Something went wrong during the request. There may be a connection issue or the server may be down. Please try again later.');
      setArticles([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setKeyword(e.target.value);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        className="search-form__input"
        type="text"
        placeholder="Enter topic"
        value={keyword}
        onChange={handleInputChange}
        required
      />
      <button className="search-form__button" type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchForm;
