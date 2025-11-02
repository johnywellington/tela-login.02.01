
import React, { useState } from 'react';
import { GoogleIcon } from './icons/GoogleIcon';

// --- Simple "Database" using localStorage ---
// In a real app, this would be replaced with API calls to a secure backend.
const DB_KEY = 'users_db';

interface User {
  email: string;
  password: string; // NOTE: Passwords should always be hashed in a real application.
}

const getUsers = (): User[] => {
  const users = localStorage.getItem(DB_KEY);
  return users ? JSON.parse(users) : [];
};

const addUser = (user: User): boolean => {
  const users = getUsers();
  const userExists = users.some(u => u.email === user.email);
  if (userExists) {
    return false; // User already exists
  }
  users.push(user);
  localStorage.setItem(DB_KEY, JSON.stringify(users));
  return true;
};

const findUser = (credentials: User): boolean => {
    const users = getUsers();
    return users.some(u => u.email === credentials.email && u.password === credentials.password);
}
// --- End of Database Logic ---

interface LoginProps {
    onLoginSuccess: (email: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [feedback, setFeedback] = useState({ message: '', type: '' });

  const resetFormState = () => {
    setEmail('');
    setPassword('');
    setFeedback({ message: '', type: '' });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !password) {
        setFeedback({ message: 'Por favor, preencha todos os campos.', type: 'error' });
        return;
    }
    setIsLoading(true);
    setFeedback({ message: '', type: '' });
    
    // Simulate network delay
    setTimeout(() => {
        if (isLoginMode) {
            // Handle Login
            if (findUser({ email, password })) {
                onLoginSuccess(email);
            } else {
                setFeedback({ message: 'E-mail ou senha inválidos.', type: 'error' });
            }
        } else {
            // Handle Sign-up
            const success = addUser({ email, password });
            if (success) {
                setFeedback({ message: 'Conta criada com sucesso! Por favor, faça o login.', type: 'success' });
                setIsLoginMode(true);
                setPassword(''); // Clear password field for the user to log in
            } else {
                setFeedback({ message: 'Este e-mail já está em uso.', type: 'error' });
            }
        }
        setIsLoading(false);
    }, 1000);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    // This remains a simulation as real Google Auth requires a backend and extensive setup.
    setTimeout(() => {
      setIsLoading(false);
      alert('A autenticação do Google é uma simulação e não funcional neste ambiente.');
    }, 1500);
  };
  
  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    resetFormState();
  }

  const FeedbackMessage = () => {
    if (!feedback.message) return null;
    const baseClasses = "text-sm p-3 rounded-lg mb-4 text-center";
    const typeClasses = feedback.type === 'error'
      ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
      : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
    return (
        <div className={`${baseClasses} ${typeClasses}`} role="alert">
            {feedback.message}
        </div>
    )
  }

  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-6 transform transition-all hover:scale-105 duration-300">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {isLoginMode ? 'Bem-vindo de volta!' : 'Crie sua conta'}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          {isLoginMode ? 'Faça login para continuar.' : 'É rápido e fácil.'}
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit} noValidate>
        <FeedbackMessage />
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-gray-700 dark:text-gray-300 block mb-2">
            Endereço de e-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            placeholder="voce@exemplo.com"
          />
        </div>

        <div>
            <div className="flex justify-between items-center mb-2">
                 <label htmlFor="password" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Senha
                </label>
                {isLoginMode && (
                    <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300">
                        Esqueceu a senha?
                    </a>
                )}
            </div>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={isLoginMode ? "current-password" : "new-password"}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            placeholder="Sua senha"
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Carregando...' : (isLoginMode ? 'Entrar' : 'Inscrever-se')}
          </button>
        </div>
      </form>

      {isLoginMode && (
        <>
            <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                </div>
                <div className="relative bg-white dark:bg-gray-800 px-2 text-sm text-gray-500 dark:text-gray-400">
                OU
                </div>
            </div>
            
            <div>
                <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                <GoogleIcon className="w-5 h-5 mr-3" />
                <span>Entrar com o Google</span>
                </button>
            </div>
        </>
      )}

      <p className="text-sm text-center text-gray-500 dark:text-gray-400">
        {isLoginMode ? 'Não tem uma conta?' : 'Já tem uma conta?'}{' '}
        <button onClick={toggleMode} className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 focus:outline-none bg-transparent border-none cursor-pointer p-0">
          {isLoginMode ? 'Inscreva-se' : 'Faça login'}
        </button>
      </p>
    </div>
  );
};

export default Login;
