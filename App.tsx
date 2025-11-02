
import React, { useState, useEffect } from 'react';
import Login from './components/Login';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    // Check if a user session exists on component mount
    const loggedInUserEmail = sessionStorage.getItem('loggedInUser');
    if (loggedInUserEmail) {
      setIsLoggedIn(true);
      setUserEmail(loggedInUserEmail);
    }
  }, []);

  const handleLoginSuccess = (email: string) => {
    sessionStorage.setItem('loggedInUser', email);
    setIsLoggedIn(true);
    setUserEmail(email);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('loggedInUser');
    setIsLoggedIn(false);
    setUserEmail(null);
  };

  return (
    <main className="bg-gray-100 dark:bg-gray-900 min-h-screen w-full flex items-center justify-center p-4">
      {isLoggedIn ? (
        <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 text-center transition-all duration-300">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Login bem-sucedido!</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-4">Bem-vindo(a), {userEmail}!</p>
          <button
            onClick={handleLogout}
            className="mt-6 w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Sair
          </button>
        </div>
      ) : (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}
    </main>
  );
};

export default App;
