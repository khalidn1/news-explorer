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
    return Promise.reject(`Error: ${res.status}`);
  }

  searchNews(keyword) {
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - 7); // Last week
    const from = fromDate.toISOString().split('T')[0];

    return fetch(
      `${this._baseUrl}/everything?q=${keyword}&from=${from}&sortBy=publishedAt&apiKey=${this._apiKey}`
    ).then(this._checkResponse);
  }
}

const newsApi = new NewsApi();
export default newsApi;
