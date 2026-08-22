import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Bell } from 'lucide-react';
import { Avatar, Dropdown, Button } from '@/components/ui';
import { useAuthContext } from '@/context/AuthContext';
import { useLogout } from '@/hooks/useAuth';

export function Navbar() {
  const { user } = useAuthContext();
  const { mutate: logout } = useLogout();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => navigate('/login'),
    });
  };

  const menuItems = [
    { label: 'Profile Settings', icon: <User size={16} />, onClick: () => navigate('/profile') },
    { type: 'divider' },
    { label: 'Sign out', icon: <LogOut size={16} />, onClick: handleLogout, danger: true },
  ];

  return (
    <header className="gt-navbar">
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--gt-space-4)' }}>
        <Button variant="ghost" className="gt-icon-btn" aria-label="Notifications">
          <Bell size={20} />
        </Button>
        <Dropdown 
          trigger={<Avatar name={user?.name || 'User'} src={user?.avatar} size="sm" style={{ cursor: 'pointer' }} />}
          items={menuItems}
          align="end"
        />
      </div>
    </header>
  );
}
