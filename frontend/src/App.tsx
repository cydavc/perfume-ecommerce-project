import { useState } from 'react';
import type { User } from './types';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Perfumes from './pages/Perfumes';
import './App.css';

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  if (user.role === 'admin') {
    return <Admin user={user} onLogout={handleLogout} />;
  }

  return <Perfumes user={user} onLogout={handleLogout} />;
}

export default App;