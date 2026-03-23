import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from '../../contexts/AppContext';
import { AuthProvider } from '../../contexts/AuthContext';
import Header from '../Header/Header';
import Main from '../Main/Main';
import SavedNews from '../SavedNews/SavedNews';
import Footer from '../Footer/Footer';
import LoginModal from '../LoginModal/LoginModal';
import RegisterModal from '../RegisterModal/RegisterModal';
import './App.css';

function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);
  const openRegisterModal = () => setIsRegisterModalOpen(true);
  const closeRegisterModal = () => setIsRegisterModalOpen(false);

  const switchToRegister = () => {
    closeLoginModal();
    openRegisterModal();
  };

  const switchToLogin = () => {
    closeRegisterModal();
    openLoginModal();
  };

  return (
    <AuthProvider>
      <AppProvider>
        <div className="page">
          <Router>
            <Header onOpenLoginModal={openLoginModal} />
            <Routes>
              <Route path="/" element={<Main />} />
              <Route path="/saved-news" element={<SavedNews />} />
            </Routes>
            <Footer />
            <LoginModal 
              isOpen={isLoginModalOpen}
              onClose={closeLoginModal}
              onSwitchToRegister={switchToRegister}
            />
            <RegisterModal
              isOpen={isRegisterModalOpen}
              onClose={closeRegisterModal}
              onSwitchToLogin={switchToLogin}
            />
          </Router>
        </div>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
