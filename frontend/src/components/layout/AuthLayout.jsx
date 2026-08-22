import React from 'react';
import { Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <div className="gt-auth-layout">
      <div className="gt-auth-card">
        <Outlet />
      </div>
    </div>
  );
}
