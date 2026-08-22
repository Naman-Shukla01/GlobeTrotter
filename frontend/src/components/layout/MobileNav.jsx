import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Plane, MapPin, Compass } from 'lucide-react';

export function MobileNav() {
  return (
    <nav className="gt-mobile-nav">
      <div className="gt-mobile-nav-items">
        <NavLink to="/dashboard" className={({ isActive }) => `gt-mobile-nav-link ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={24} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/trips" className={({ isActive }) => `gt-mobile-nav-link ${isActive ? 'active' : ''}`}>
          <Plane size={24} />
          <span>Trips</span>
        </NavLink>
        <NavLink to="/cities" className={({ isActive }) => `gt-mobile-nav-link ${isActive ? 'active' : ''}`}>
          <MapPin size={24} />
          <span>Cities</span>
        </NavLink>
        <NavLink to="/activities" className={({ isActive }) => `gt-mobile-nav-link ${isActive ? 'active' : ''}`}>
          <Compass size={24} />
          <span>Explore</span>
        </NavLink>
      </div>
    </nav>
  );
}
