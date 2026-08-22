import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Plane, MapPin, Compass, Settings, ShieldAlert } from 'lucide-react';
import { useAuthContext } from '@/context/AuthContext';

export function Sidebar() {
  const { user } = useAuthContext();
  
  return (
    <aside className="gt-sidebar">
      <div className="gt-sidebar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gt-color-primary)', fontWeight: 'bold', fontSize: 'var(--gt-text-lg)' }}>
          <Compass size={24} />
          GlobeTrotter
        </div>
      </div>
      
      <nav className="gt-sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => `gt-nav-link ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} /> Dashboard
        </NavLink>
        <NavLink to="/trips" className={({ isActive }) => `gt-nav-link ${isActive ? 'active' : ''}`}>
          <Plane size={20} /> My Trips
        </NavLink>
        <NavLink to="/cities" className={({ isActive }) => `gt-nav-link ${isActive ? 'active' : ''}`}>
          <MapPin size={20} /> Discover Cities
        </NavLink>
        <NavLink to="/activities" className={({ isActive }) => `gt-nav-link ${isActive ? 'active' : ''}`}>
          <Compass size={20} /> Activities
        </NavLink>
        
        {user?.role === 'admin' && (
          <>
            <div style={{ marginTop: 'auto', marginBottom: '8px', padding: '0 var(--gt-space-4)', fontSize: '11px', color: 'var(--gt-color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Admin
            </div>
            <NavLink to="/admin" className={({ isActive }) => `gt-nav-link ${isActive ? 'active' : ''}`}>
              <ShieldAlert size={20} /> Admin Panel
            </NavLink>
          </>
        )}
      </nav>
      
      <div className="gt-sidebar-footer">
        <NavLink to="/profile" className={({ isActive }) => `gt-nav-link ${isActive ? 'active' : ''}`} style={{ padding: 'var(--gt-space-2)' }}>
          <Settings size={20} /> Settings
        </NavLink>
      </div>
    </aside>
  );
}
