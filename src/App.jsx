import React, { useState } from 'react';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <div className="App">
      {!isLoggedIn && <LoginPage onLogin={handleLogin} />}
      <div className={!isLoggedIn ? 'blurred' : ''}>
        <DashboardPage />
      </div>
    </div>
  );
}

export default App;
