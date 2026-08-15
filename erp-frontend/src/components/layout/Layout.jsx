import React from 'react';

export default function Layout({ children }) {
  return (
    <div style={{ 
      display: 'flex', minHeight: '100vh', backgroundColor: '#F4F6F5',
      fontFamily: "'Plus Jakarta Sans', sans-serif" 
    }}>
      {/* Sidebar for Desktop, hidden for Mobile */}
      <aside style={{ width: '260px', background: '#112E20', color: 'white', padding: '24px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '40px' }}>ERP // CORE</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <a href="/" style={{ color: '#A3B8AE', textDecoration: 'none' }}>Dashboard</a>
          <a href="/customers" style={{ color: '#A3B8AE', textDecoration: 'none' }}>Ledger</a>
        </nav>
      </aside>
      
      {/* Main Content Area */}
      <main style={{ flex: 1, overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  );
}