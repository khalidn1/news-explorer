import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const login = async (email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsLoggedIn(true);
        setCurrentUser({
          name: 'Elise',
          email: email
        });
        resolve({ success: true });
      }, 1000);
    });
  };

  const register = async (email, password, username) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsLoggedIn(true);
        setCurrentUser({
          name: username,
          email: email
        });
        resolve({ success: true });
      }, 1000);
    });
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const value = {
    isLoggedIn,
    currentUser,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
