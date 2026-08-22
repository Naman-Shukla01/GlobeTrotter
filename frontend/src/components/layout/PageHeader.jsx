import React from 'react';

export function PageHeader({ title, description, children }) {
  return (
    <div className="gt-page-header">
      <div>
        <h1 className="gt-page-title">{title}</h1>
        {description && <p className="gt-page-description">{description}</p>}
      </div>
      {children && (
        <div style={{ display: 'flex', gap: 'var(--gt-space-3)' }}>
          {children}
        </div>
      )}
    </div>
  );
}

export function PageContainer({ children }) {
  return (
    <div className="gt-page-container">
      {children}
    </div>
  );
}
