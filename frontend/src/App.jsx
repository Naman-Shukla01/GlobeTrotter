import React, { useState } from 'react';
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
import { MapPin, Plane, Settings, LogOut, Info } from 'lucide-react';

function ShowcaseContent() {
  const { showToast } = useToast();

  // State managers for showcase
  const [searchVal, setSearchVal] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [dateVal, setDateVal] = useState('2026-08-22');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const handleSearchChange = (e) => {
    setSearchVal(e.target.value);
    setSearchLoading(true);
    setTimeout(() => setSearchLoading(false), 800);
  };

  const handleConfirmAction = () => {
    setConfirmLoading(true);
    setTimeout(() => {
      setConfirmLoading(false);
      setIsConfirmOpen(false);
      showToast({
        title: 'Action confirmed',
        description: 'The trip has been successfully canceled.',
        variant: 'success',
      });
    }, 1500);
  };

  return (
    <div style={{ paddingBottom: '100px' }}>
      <header className="showcase-header">
        <h1>GlobeTrotter Design System</h1>
        <p>A library of 18 premium, minimal UI primitives for modern travel applications.</p>
      </header>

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
            <Button variant="outline" iconLeft={<Plane size={14} />}>With Left Icon</Button>
            <Button variant="primary" iconRight={<ChevronRightIcon />}>With Right Icon</Button>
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
              placeholder="Enter your email" 
              helperText="We'll never share your email address." 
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
              label="Destination Region"
              placeholder="Choose a region"
              options={[
                { value: 'europe', label: 'Europe' },
                { value: 'asia', label: 'Asia' },
                { value: 'america', label: 'North America' },
              ]}
            />
            <Select 
              label="Disabled Dropdown"
              disabled
              options={[{ value: '1', label: 'Option 1' }]}
            />
            <Select 
              label="Error State Dropdown"
              error="Please select a valid option."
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
          <div className="showcase-grid">
            <Textarea 
              label="Trip Description" 
              placeholder="Tell us about your travel plans..." 
            />
          </div>
        </div>
      </section>

      {/* 5. SEARCH INPUT */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">5. Search Input</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-grid">
            <SearchInput 
              value={searchVal}
              onChange={handleSearchChange}
              onClear={() => setSearchVal('')}
              loading={searchLoading}
              placeholder="Search cities or activities..."
            />
          </div>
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
                <h3 style={{ fontSize: 'var(--gt-text-md)', fontWeight: 'var(--gt-weight-semibold)' }}>Paris Exploration</h3>
                <span style={{ fontSize: 'var(--gt-text-xs)', color: 'var(--gt-color-text-secondary)' }}>5 days • 2 travelers</span>
              </Card.Header>
              <Card.Body>
                <p style={{ fontSize: 'var(--gt-text-sm)', color: 'var(--gt-color-text-secondary)' }}>
                  Discover the charming cafes of Montmartre, view the Mona Lisa at the Louvre, and watch the Eiffel Tower sparkle.
                </p>
              </Card.Body>
              <Card.Footer>
                <Button variant="ghost" size="sm" style={{ paddingLeft: 0 }}>View Itinerary</Button>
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
            <Badge variant="neutral">Default</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success" showDot>Active</Badge>
            <Badge variant="warning" showDot>Pending</Badge>
            <Badge variant="danger" showDot>Canceled</Badge>
            <Badge variant="info">Info Badge</Badge>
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
            <Avatar name="Sarah Jenkins" size="xl" />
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
              { id: 'stops', label: 'Stops & Route', content: <div style={{ padding: 'var(--gt-space-2) 0' }}>Paris ➔ Rome ➔ Venice</div> },
              { id: 'activities', label: 'Activities', content: <div style={{ padding: 'var(--gt-space-2) 0' }}>Eiffel Tower Tour, Museum entry</div> },
              { id: 'budget', label: 'Budget Details', content: <div style={{ padding: 'var(--gt-space-2) 0' }}>Total Estimated Cost: $1,250</div> },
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
          <div className="showcase-row">
            <Dropdown 
              trigger={<Button variant="outline">Options Dropdown</Button>}
              items={[
                { label: 'View Profile', icon: <Avatar name="User" size="sm" />, onClick: () => showToast({ title: 'Profile clicked' }) },
                { label: 'Trip Settings', icon: <Settings size={14} />, onClick: () => showToast({ title: 'Settings clicked' }) },
                { divider: true },
                { label: 'Sign Out', icon: <LogOut size={14} />, danger: true, onClick: () => showToast({ title: 'Signed out' }) },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 11 & 12. OVERLAYS (MODAL, DRAWER, DIALOG) */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">11, 12, 18. Overlay components (Modal, Drawer, ConfirmationDialog)</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-row">
            <Button variant="outline" onClick={() => setIsModalOpen(true)}>Open Modal</Button>
            <Button variant="outline" onClick={() => setIsDrawerOpen(true)}>Open Drawer</Button>
            <Button variant="danger" onClick={() => setIsConfirmOpen(true)}>Open Confirmation Dialog</Button>
          </div>

          <Modal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            title="Edit Destination Info"
            footer={
              <>
                <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                <Button variant="primary" onClick={() => setIsModalOpen(false)}>Save Changes</Button>
              </>
            }
          >
            <Input label="City Title" defaultValue="Paris" />
            <Input label="Country" defaultValue="France" />
          </Modal>

          <Drawer 
            isOpen={isDrawerOpen} 
            onClose={() => setIsDrawerOpen(false)} 
            title="Quick Preferences"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gt-space-4)' }}>
              <Select 
                label="Language Preference"
                options={[
                  { value: 'en', label: 'English' },
                  { value: 'fr', label: 'Français' },
                ]}
              />
              <Input label="Maximum Daily Budget" placeholder="$200" />
            </div>
          </Drawer>

          <ConfirmationDialog 
            isOpen={isConfirmOpen}
            onClose={() => setIsConfirmOpen(false)}
            onConfirm={handleConfirmAction}
            title="Cancel Planned Trip"
            message="Are you sure you want to cancel your upcoming trip to Paris? This action cannot be undone."
            confirmText="Yes, Cancel Trip"
            confirmVariant="danger"
            loading={confirmLoading}
          />
        </div>
      </section>

      {/* 13. TOOLTIP */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">13. Tooltip</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-row">
            <Tooltip content="Requires authentication to view full details" position="top">
              <span style={{ cursor: 'help', display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'underline dotted' }}>
                <Info size={14} /> Shared Itinerary Info
              </span>
            </Tooltip>
          </div>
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
              { label: 'Home', href: '#' },
              { label: 'Trips', href: '#' },
              { label: 'Europe Summer Plan' },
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
            totalPages={5}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>
      </section>

      {/* 16. DATEPICKER */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">16. DatePicker</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-grid">
            <DatePicker 
              label="Departure Date" 
              value={dateVal} 
              onChange={(date) => setDateVal(date)}
            />
          </div>
        </div>
      </section>

      {/* 17. TOASTS */}
      <section className="showcase-section">
        <div className="showcase-section-header">
          <h2 className="showcase-section-title">17. Toast Notifications</h2>
        </div>
        <div className="showcase-section-body">
          <div className="showcase-row">
            <Button variant="outline" onClick={() => showToast({ title: 'Info Notification', description: 'Your session expires in 10 minutes.', variant: 'info' })}>Info Toast</Button>
            <Button variant="secondary" onClick={() => showToast({ title: 'Success', description: 'Destination saved to your list.', variant: 'success' })}>Success Toast</Button>
            <Button variant="outline" onClick={() => showToast({ title: 'Warning', description: 'Daily budget limit has been reached.', variant: 'warning' })}>Warning Toast</Button>
            <Button variant="danger" onClick={() => showToast({ title: 'System Error', description: 'Could not connect to travel service.', variant: 'danger' })}>Error Toast</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

// Simple Helper Component
const ChevronRightIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6"/>
  </svg>
);

export default function App() {
  return (
    <ToastProvider>
      <ShowcaseContent />
    </ToastProvider>
  );
}
