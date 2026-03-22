import { useState } from 'react';
import './SearchForm.css';

function SearchForm() {
  const [keyword, setKeyword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      // TODO: Implement search functionality
      console.log('Searching for:', keyword);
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
