import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Button } from './components/ui/Button.jsx';
import { Input } from './components/ui/Input.jsx';
import { Select } from './components/ui/Select.jsx';
import { Textarea } from './components/ui/Textarea.jsx';
import { SearchInput } from './components/ui/SearchInput.jsx';
import { Card } from './components/ui/Card.jsx';
import { Badge } from './components/ui/Badge.jsx';
import { Avatar } from './components/ui/Avatar.jsx';
import { Tabs } from './components/ui/Tabs.jsx';
import { Dropdown } from './components/ui/Dropdown.jsx';
import { Modal } from './components/ui/Modal.jsx';
import { Drawer } from './components/ui/Drawer.jsx';
import { Tooltip } from './components/ui/Tooltip.jsx';
import { Breadcrumb } from './components/ui/Breadcrumb.jsx';
import { Pagination } from './components/ui/Pagination.jsx';
import { DatePicker } from './components/ui/DatePicker.jsx';
import { ToastProvider, useToast } from './components/ui/ToastContext.jsx';
import { ConfirmationDialog } from './components/ui/ConfirmationDialog.jsx';
import { EmptyState } from './components/ui/EmptyState.jsx';
import { ErrorState } from './components/ui/ErrorState.jsx';
import { DemoForm } from './components/ui/DemoForm.jsx';
import {
  CardSkeleton,
  ListSkeleton,
  ItinerarySkeleton,
  DashboardSkeleton,
  ProfileSkeleton,
  ChartSkeleton,
  SearchResultsSkeleton
} from './components/ui/SkeletonLayouts.jsx';
import {
  MapPin,
  Plane,
  Settings,
  LogOut,
  Info,
  FolderOpen,
  WifiOff,
  Trash2,
  UserX,
  Map,
  Compass
} from 'lucide-react';
import { LoginPage, SignupPage, ForgotPasswordPage, ResetPasswordPage } from './pages/AuthPages.jsx';

function ShowcaseContent() {
  const { showToast } = useToast();

  // Active showcase tab
  const [activeViewTab, setActiveViewTab] = useState('primitives');

  // Primitives State
  const [searchVal, setSearchVal] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [dateVal, setDateVal] = useState('2026-08-22');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // UX Infrastructure States
  const [activeSkeleton, setActiveSkeleton] = useState('dashboard');
  const [isConfirmTripOpen, setIsConfirmTripOpen] = useState(false);
  const [isConfirmActivityOpen, setIsConfirmActivityOpen] = useState(false);
  const [isConfirmStopOpen, setIsConfirmStopOpen] = useState(false);
  const [isConfirmAccountOpen, setIsConfirmAccountOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const handleSearchChange = (e) => {
    setSearchVal(e.target.value);
    setSearchLoading(true);
    setTimeout(() => setSearchLoading(false), 800);
  };

  // Generic simulated delete trigger helper
  const triggerSimulatedAction = (confirmType, closeDialogFn) => {
    setConfirmLoading(true);
    setTimeout(() => {
      setConfirmLoading(false);
      closeDialogFn(false);
      showToast({
        title: 'Action Completed',
        description: `Successfully processed deletion request: ${confirmType}.`,
        variant: 'success',
      });
    }, 1500);
  };

  const primitivesLayout = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-10)' }}>
      {/* 1. BUTTONS */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">1. Button</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-row">
            <Button variant="primary">Primary Action</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="danger">Destructive</Button>
          </div>
          <div className="showcase-row">
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="md">Medium</Button>
            <Button variant="primary" size="lg">Large</Button>
          </div>
          <div className="showcase-row">
            <Button variant="primary" disabled>Disabled State</Button>
            <Button variant="primary" loading>Loading State</Button>
            <Button variant="outline" iconLeft={<Plane size={14} />}>Left Icon</Button>
          </div>
        </div>
      </section>

      {/* 2. INPUTS */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">2. Input</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-grid">
            <Input 
              label="Standard Text Input" 
              placeholder="e.g. Paris, France" 
              value={textInput} 
              onChange={(e) => setTextInput(e.target.value)}
            />
            <Input 
              label="With Helper Text" 
              placeholder="Enter email" 
              helperText="We'll never share your email." 
            />
            <Input 
              label="Disabled State" 
              placeholder="Cannot edit this" 
              disabled 
            />
            <Input 
              label="Error State" 
              placeholder="e.g. invalid-email" 
              error="Please enter a valid email address." 
            />
          </div>
        </div>
      </section>

      {/* 3. SELECT */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">3. Select</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-grid">
            <Select 
              label="Region"
              placeholder="Choose a region"
              options={[
                { value: 'europe', label: 'Europe' },
                { value: 'asia', label: 'Asia' },
                { value: 'america', label: 'North America' },
              ]}
            />
            <Select 
              label="Disabled"
              disabled
              options={[{ value: '1', label: 'Option 1' }]}
            />
            <Select 
              label="Error State"
              error="Please select an option."
              options={[{ value: '1', label: 'Option 1' }]}
            />
          </div>
        </div>
      </section>

      {/* 4. TEXTAREA */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">4. Textarea</h2>
        </div>
        <div className="showcase-section-body">
          <Textarea 
            label="Itinerary Notes" 
            placeholder="Describe your travel preference details..." 
          />
        </div>
      </section>

      {/* 5. SEARCH INPUT */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">5. Search Input</h2>
        </div>
        <div className="showcase-section-body">
          <SearchInput 
            value={searchVal}
            onChange={handleSearchChange}
            onClear={() => setSearchVal('')}
            loading={searchLoading}
            placeholder="Search destination cities..."
          />
        </div>
      </section>

      {/* 6. CARDS */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">6. Card</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-grid">
            <Card hoverable>
              <Card.Header>
                <h3 style={{ fontSize: 'var(--gt-text-md)', fontWeight: 'var(--gt-weight-semibold)' }}>Rome Gateway</h3>
                <span style={{ fontSize: 'var(--gt-text-xs)', color: 'var(--gt-color-text-secondary)' }}>Historic Tour</span>
              </Card.Header>
              <Card.Body>
                <p style={{ fontSize: 'var(--gt-text-sm)', color: 'var(--gt-color-text-secondary)' }}>
                  Explore the ancient monuments and exquisite gelato parlors of the Eternal City.
                </p>
              </Card.Body>
              <Card.Footer>
                <Button variant="ghost" size="sm" style={{ paddingLeft: 0 }}>View Itinerary Details</Button>
              </Card.Footer>
            </Card>
          </div>
        </div>
      </section>

      {/* 7. BADGES */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">7. Badge</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-row">
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success" showDot>Active</Badge>
            <Badge variant="warning" showDot>Pending</Badge>
            <Badge variant="danger" showDot>Declined</Badge>
            <Badge variant="info">Featured</Badge>
          </div>
        </div>
      </section>

      {/* 8. AVATAR */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">8. Avatar</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-row" style={{ gap: 'var(--gt-space-6)' }}>
            <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" size="sm" />
            <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" size="md" status="online" />
            <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" size="lg" status="offline" />
            <Avatar name="Explorer Doe" size="xl" />
          </div>
        </div>
      </section>

      {/* 9. TABS */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">9. Tabs</h2>
        </div>
        <div className="showcase-section-body">
          <Tabs 
            tabs={[
              { id: '1', label: 'Tab Single One', content: <div>This is Tab Content One</div> },
              { id: '2', label: 'Tab Single Two', content: <div>This is Tab Content Two</div> },
            ]}
          />
        </div>
      </section>

      {/* 10. DROPDOWN */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">10. Dropdown</h2>
        </div>
        <div className="showcase-section-body">
          <Dropdown 
            trigger={<Button variant="outline">Settings Menu</Button>}
            items={[
              { label: 'Edit Profile', onClick: () => showToast({ title: 'Edit Profile clicked' }) },
              { label: 'Notifications', onClick: () => showToast({ title: 'Notifications clicked' }) },
              { divider: true },
              { label: 'Log Out', danger: true, onClick: () => showToast({ title: 'Logout clicked' }) },
            ]}
          />
        </div>
      </section>

      {/* 11 & 12. OVERLAYS */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">11, 12. Overlays</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-row">
            <Button variant="outline" onClick={() => setIsModalOpen(true)}>Open Modal Dialog</Button>
            <Button variant="outline" onClick={() => setIsDrawerOpen(true)}>Open Right Drawer</Button>
          </div>
          
          <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Sample Modal Dialog">
            <p style={{ fontSize: 'var(--gt-text-sm)' }}>Standard modal context contents inside the dialogue box layout.</p>
          </Modal>

          <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Trip Menu options">
            <p style={{ fontSize: 'var(--gt-text-sm)' }}>Navigation and quick settings panel slides from the right side.</p>
          </Drawer>
        </div>
      </section>

      {/* 13. TOOLTIP */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">13. Tooltip</h2>
        </div>
        <div className="showcase-section-body">
          <Tooltip content="Tooltip explanation details pop up over elements.">
            <span style={{ textDecoration: 'underline dotted', cursor: 'help' }}>Hover me for hints</span>
          </Tooltip>
        </div>
      </section>

      {/* 14. BREADCRUMBS */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">14. Breadcrumb</h2>
        </div>
        <div className="showcase-section-body">
          <Breadcrumb 
            items={[
              { label: 'Trips list', href: '#' },
              { label: 'Current Plan' },
            ]}
          />
        </div>
      </section>

      {/* 15. PAGINATION */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">15. Pagination</h2>
        </div>
        <div className="showcase-section-body">
          <Pagination 
            currentPage={currentPage}
            totalPages={4}
            onPageChange={(p) => setCurrentPage(p)}
          />
        </div>
      </section>

      {/* 16. DATEPICKER */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">16. DatePicker</h2>
        </div>
        <div className="showcase-section-body">
          <DatePicker 
            label="Trip Arrival Date" 
            value={dateVal} 
            onChange={(d) => setDateVal(d)}
          />
        </div>
      </section>
    </div>
  );

  const infrastructureLayout = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-10)' }}>
      {/* 1. SKELETON LAYOUTS */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">Loading Skeletons</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-row" style={{ marginBottom: 'var(--gt-space-4)' }}>
            <Button variant={activeSkeleton === 'dashboard' ? 'primary' : 'outline'} onClick={() => setActiveSkeleton('dashboard')}>Dashboard</Button>
            <Button variant={activeSkeleton === 'itinerary' ? 'primary' : 'outline'} onClick={() => setActiveSkeleton('itinerary')}>Itinerary Timeline</Button>
            <Button variant={activeSkeleton === 'profile' ? 'primary' : 'outline'} onClick={() => setActiveSkeleton('profile')}>Profile Form</Button>
            <Button variant={activeSkeleton === 'chart' ? 'primary' : 'outline'} onClick={() => setActiveSkeleton('chart')}>Statistics Chart</Button>
            <Button variant={activeSkeleton === 'search' ? 'primary' : 'outline'} onClick={() => setActiveSkeleton('search')}>Search Results</Button>
          </div>
          
          <div style={{ border: 'var(--gt-border)', padding: 'var(--gt-space-5)', borderRadius: 'var(--gt-radius-md)', backgroundColor: '#faf9f6' }}>
            {activeSkeleton === 'dashboard' && <DashboardSkeleton />}
            {activeSkeleton === 'itinerary' && <ItinerarySkeleton />}
            {activeSkeleton === 'profile' && <ProfileSkeleton />}
            {activeSkeleton === 'chart' && <ChartSkeleton />}
            {activeSkeleton === 'search' && <SearchResultsSkeleton />}
          </div>
        </div>
      </section>

      {/* 2. EMPTY STATES */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">Empty States</h2>
        </div>
        <div className="showcase-section-body">
          <EmptyState 
            icon={<FolderOpen size={48} />}
            title="No travel itineraries found"
            description="You haven't planned any trips yet. Create your first itinerary to start mapping your globetrotting adventures."
            actionText="Plan a New Trip"
            onActionClick={() => showToast({ title: 'Redirecting to planner...', variant: 'info' })}
          />
        </div>
      </section>

      {/* 3. ERROR STATES */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">Error States (Sanitized)</h2>
        </div>
        <div className="showcase-section-body">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-4)' }}>
            <ErrorState 
              title="Failed to fetch cities list"
              description="Our servers are currently undergoing maintenance. Your local database copy is preserved."
              onRetry={() => showToast({ title: 'Retrying connection...', variant: 'info' })}
            />
            <ErrorState 
              title="Database Exception Triggered"
              error={new Error('SequelizeConnectionRefusedError: fatal query syntax constraints failed on line 10')}
              description="A database anomaly was blocked. User details were sanitized."
              onRetry={() => showToast({ title: 'Re-evaluating schemas...', variant: 'warning' })}
            />
          </div>
        </div>
      </section>

      {/* 4. DESTRUCTIVE CONFIRMATIONS */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">Confirmation Dialogs (Destructive Actions)</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-row">
            <Button variant="danger" onClick={() => setIsConfirmTripOpen(true)}>Delete Trip</Button>
            <Button variant="danger" onClick={() => setIsConfirmActivityOpen(true)}>Delete Activity</Button>
            <Button variant="danger" onClick={() => setIsConfirmStopOpen(true)}>Remove Stop</Button>
            <Button variant="danger" onClick={() => setIsConfirmAccountOpen(true)}>Delete Account</Button>
          </div>

          <ConfirmationDialog
            isOpen={isConfirmTripOpen}
            onClose={() => setIsConfirmTripOpen(false)}
            onConfirm={() => triggerSimulatedAction('Delete Trip', setIsConfirmTripOpen)}
            title="Delete Travel Itinerary?"
            message="Are you sure you want to permanently delete 'Europe Summer Plan 2026'? This action will erase all associated stops, budgets, and booked activities."
            confirmText="Delete Itinerary"
            confirmVariant="danger"
            loading={confirmLoading}
          />

          <ConfirmationDialog
            isOpen={isConfirmActivityOpen}
            onClose={() => setIsConfirmActivityOpen(false)}
            onConfirm={() => triggerSimulatedAction('Delete Activity', setIsConfirmActivityOpen)}
            title="Delete Selected Activity?"
            message="Are you sure you want to remove 'Eiffel Tower Guided Climb'? This will recalculate your daily itinerary stops and estimated trip budgets."
            confirmText="Delete Activity"
            confirmVariant="danger"
            loading={confirmLoading}
          />

          <ConfirmationDialog
            isOpen={isConfirmStopOpen}
            onClose={() => setIsConfirmStopOpen(false)}
            onConfirm={() => triggerSimulatedAction('Remove Stop', setIsConfirmStopOpen)}
            title="Remove Travel Stop?"
            message="Are you sure you want to remove the stop 'Rome, Italy'? Activities scheduled inside this stop will be deleted from your travel schedule."
            confirmText="Remove Stop"
            confirmVariant="danger"
            loading={confirmLoading}
          />

          <ConfirmationDialog
            isOpen={isConfirmAccountOpen}
            onClose={() => setIsConfirmAccountOpen(false)}
            onConfirm={() => triggerSimulatedAction('Delete Account', setIsConfirmAccountOpen)}
            title="Delete GlobeTrotter Account?"
            message="This action is irreversible. All your profile photos, planned itineraries, saved locations, and user settings will be completely deleted from our database server."
            confirmText="Delete My Account"
            confirmVariant="danger"
            loading={confirmLoading}
          />
        </div>
      </section>

      {/* 5. FORMS VALIDATIONS */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">Forms Infrastructure (React Hook Form)</h2>
        </div>
        <div className="showcase-section-body" style={{ alignItems: 'center' }}>
          <DemoForm />
        </div>
      </section>
    </div>
  );

  return (
    <div style={{ paddingBottom: '100px' }}>
      <header className="showcase-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1>GlobeTrotter Showroom</h1>
          <p>Explore Visual Theme, Component Primitives, Skeletons, and Form Validations.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button variant={activeViewTab === 'primitives' ? 'primary' : 'outline'} onClick={() => setActiveViewTab('primitives')}>
            <Compass size={16} /> UI Primitives
          </Button>
          <Button variant={activeViewTab === 'infrastructure' ? 'primary' : 'outline'} onClick={() => setActiveViewTab('infrastructure')}>
            <Map size={16} /> UX Infrastructure
          </Button>
        </div>
      </header>

      {activeViewTab === 'primitives' ? primitivesLayout : infrastructureLayout}
    </div>
  );
}

function AuthRoutes() {
  const location = useLocation();
  const authenticated = Boolean(localStorage.getItem('gt_token'));
  if (authenticated && ['/login', '/signup', '/forgot-password', '/reset-password'].includes(location.pathname)) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/signup" element={<SignupPage />} />
    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    <Route path="/reset-password" element={<ResetPasswordPage />} />
    <Route path="*" element={<ShowcaseContent />} />
  </Routes>;
}

export default function App() {
  return <ToastProvider><BrowserRouter><AuthRoutes /></BrowserRouter></ToastProvider>;
}
