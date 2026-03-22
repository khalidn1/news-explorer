import SearchForm from '../SearchForm/SearchForm';
import NewsCardsList from '../NewsCardsList/NewsCardsList';
import About from '../About/About';
import './Main.css';

function Main() {
  return (
    <main className="main">
      <section className="search">
        <div className="search__container">
          <h1 className="search__title">What's going on in the world?</h1>
          <p className="search__subtitle">
            Find the latest news on any topic and save them in your personal account.
          </p>
          <SearchForm />
        </div>
      </section>
      <NewsCardsList />
      <About />
    </main>
  );
}

export default Main;
