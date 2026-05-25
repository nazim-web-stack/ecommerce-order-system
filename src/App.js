import React, { useState } from 'react';
import LoginPage from './pages/LoginPage';
import ProductsPage from './pages/ProductsPage';
import Navbar from './components/Navbar';

function App() {
  const [role, setRole] = useState(localStorage.getItem('role') || '');

  const handleLogin = (userRole) => {
    localStorage.setItem('role', userRole);
    setRole(userRole);
  };

  const handleLogout = () => {
    localStorage.clear();
    setRole('');
  };

  return (
    <div>
      <Navbar role={role} onLogout={handleLogout} />
      {!role ? <LoginPage onLogin={handleLogin} /> : <ProductsPage />}
    </div>
  );
}

export default App;