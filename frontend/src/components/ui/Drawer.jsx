import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export const Drawer = ({
  isOpen,
  onClose,
  title,
  children,
  className = '',
  maxWidth = '400px',
  ...props
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && onClose) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="gt-drawer-overlay" 
        onClick={onClose}
        role="presentation"
      />
      <div 
        className={`gt-drawer ${className}`}
        style={{ maxWidth }}
        role="dialog"
        aria-modal="true"
        {...props}
      >
        <div className="gt-drawer-header">
          {title && <h3 className="gt-modal-title">{title}</h3>}
          <button 
            type="button" 
            className="gt-modal-close" 
            onClick={onClose}
            aria-label="Close drawer"
          >
            <X size={18} />
          </button>
        </div>
        
        <div className="gt-drawer-body">
          {children}
        </div>
      </div>
    </>
  );
};

export default Drawer;
