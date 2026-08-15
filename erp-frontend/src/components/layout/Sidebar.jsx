import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const theme = { bg: '#090D0F', cardBg: '#161D20', textMuted: '#7E8F94', emerald: '#3FE0A3', border: '#1F292D' };

  // Advanced inline Vector SVGs replacing all emojis
  const icons = {
    dashboard: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>,
    customers: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    sales: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
    inventory: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>,
    accounting: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    hr: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>,
    reports: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    bell: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    settings: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
  };

  const menuItems = [
    { path: '/dashboard', icon: icons.dashboard, label: 'Dashboard' },
    { path: '/customers', icon: icons.customers, label: 'Customers' },
    { path: '/sales', icon: icons.sales, label: 'Sales' },
    { path: '/inventory', icon: icons.inventory, label: 'Inventory' },
    { path: '/accounting', icon: icons.accounting, label: 'Accounting' },
    { path: '/hr', icon: icons.hr, label: 'HR Module' },
    { path: '/reports', icon: icons.reports, label: 'Reports' },
  ];

  return (
    <aside style={{ width: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 0', justifyContent: 'space-between', zIndex: 10, flexShrink: 0 }}>
      {/* Brand Hexagon Node Graphic */}
      <div style={{ width: '42px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: theme.emerald, filter: `drop-shadow(0px 0px 12px ${theme.emerald})` }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5"/></svg>
      </div>

      {/* Floating Capsule */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: theme.cardBg, padding: '10px', borderRadius: '40px', border: `1px solid ${theme.border}`, boxShadow: '0px 15px 30px rgba(0,0,0,0.4)' }}>
        {menuItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            title={item.label}
            style={({ isActive }) => ({
              width: '46px', height: '46px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
              backgroundColor: isActive ? '#FFFFFF' : 'transparent',
              color: isActive ? theme.bg : theme.textMuted,
              boxShadow: isActive ? `0px 8px 20px rgba(255,255,255,0.2), 0px 0px 15px rgba(63,224,163,0.2)` : 'none',
              transform: isActive ? 'scale(1.05)' : 'scale(1)'
            })}
          >
            {item.icon}
          </NavLink>
        ))}
      </div>

      {/* Footer System Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', backgroundColor: theme.cardBg, padding: '10px', borderRadius: '40px', border: `1px solid ${theme.border}` }}>
        <button title="System Alert Buffers" style={{ background: 'none', border: 'none', cursor: 'pointer', width: '36px', height: '36px', color: theme.textMuted, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icons.bell}</button>
        <button title="Hardware Adjustments" style={{ background: 'none', border: 'none', cursor: 'pointer', width: '36px', height: '36px', color: theme.textMuted, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icons.settings}</button>
      </div>
    </aside>
  );
}