import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { MobileNav } from './MobileNav';

export function AppLayout() {
  return (
    <div className="gt-app-layout">
      <Sidebar />
      <div className="gt-main-wrapper">
        <Navbar />
        <main className="gt-main-content">
          <Outlet />
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
