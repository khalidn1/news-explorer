import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from '../../contexts/AppContext';
import Header from '../Header/Header';
import Main from '../Main/Main';
import SavedNews from '../SavedNews/SavedNews';
import Footer from '../Footer/Footer';
import './App.css';

function App() {
  return (
    <AppProvider>
      <div className="page">
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/saved-news" element={<SavedNews />} />
          </Routes>
          <Footer />
        </Router>
      </div>
    </AppProvider>
  );
}

export default App;
