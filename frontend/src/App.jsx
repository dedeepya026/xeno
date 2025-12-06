import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import TenantOnboarding from './components/TenantOnboarding';
import Dashboard from './pages/Dashboard';
import Onboard from './pages/Onboard';

export default function App({ token, onLogin, onLogout }) {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedTenant, setSelectedTenant] = useState(null);

  if (!token) {
    return (
      <div style={{ maxWidth: 400, margin: '40px auto', fontFamily: 'sans-serif' }}>
        <h2>Xeno Shopify Insights - Login</h2>
        <LoginForm onLogin={onLogin} />
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <h2>Xeno Shopify Insights</h2>
        <div>
          <button onClick={() => setCurrentPage('dashboard')} style={{ marginRight: 10 }}>
            Dashboard
          </button>
          <button onClick={() => setCurrentPage('onboard')} style={{ marginRight: 10 }}>
            Onboard Store
          </button>
          <button onClick={onLogout}>Logout</button>
        </div>
      </header>

      {currentPage === 'onboard' && (
        <Onboard onTenantSelected={setSelectedTenant} />
      )}

      {currentPage === 'dashboard' && (
        <Dashboard selectedTenant={selectedTenant} onTenantSelected={setSelectedTenant} />
      )}
    </div>
  );
}
