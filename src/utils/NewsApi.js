// News API configuration
const API_KEY = process.env.REACT_APP_NEWS_API_KEY || 'your_api_key_here'; // You'll need to get this from newsapi.org
const BASE_URL = 'https://newsapi.org/v2';

class NewsApi {
  constructor() {
    this._baseUrl = BASE_URL;
    this._apiKey = API_KEY;
  }

  _checkResponse(res) {
    if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error ${res.status}: ${res.statusText || 'Something went wrong'}`);
  }

  searchNews(keyword) {
    if (!keyword || !keyword.trim()) {
      return Promise.reject('Keyword is required');
    }

    if (this._apiKey === 'your_api_key_here' || !this._apiKey) {
      return Promise.reject('News API key is not configured. Please add your API key to the .env file.');
    }

    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - 7); // Last week
    const from = fromDate.toISOString().split('T')[0];

    const searchParams = new URLSearchParams({
      q: keyword.trim(),
      from: from,
      sortBy: 'publishedAt',
      apiKey: this._apiKey,
      language: 'en',
      pageSize: 100
    });

    return fetch(`${this._baseUrl}/everything?${searchParams}`)
      .then(this._checkResponse)
      .catch((error) => {
        console.error('News API Error:', error);
        throw error;
      });
  }
}

const newsApi = new NewsApi();
export default newsApi;
