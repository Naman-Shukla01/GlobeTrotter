import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback(({ title, description, variant = 'info', duration = 3000 }) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, title, description, variant }]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const getIcon = (variant) => {
    switch (variant) {
      case 'success':
        return <CheckCircle size={18} className="gt-badge--success" style={{ background: 'none', border: 'none' }} />;
      case 'warning':
        return <AlertTriangle size={18} className="gt-badge--warning" style={{ background: 'none', border: 'none' }} />;
      case 'danger':
        return <AlertCircle size={18} className="gt-badge--danger" style={{ background: 'none', border: 'none' }} />;
      case 'info':
      default:
        return <Info size={18} className="gt-badge--info" style={{ background: 'none', border: 'none' }} />;
    }
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="gt-toast-container">
        {toasts.map((toast) => (
          <div 
            key={toast.id} 
            className={`gt-toast gt-toast--${toast.variant}`}
            role="alert"
          >
            {getIcon(toast.variant)}
            <div className="gt-toast-content">
              {toast.title && <div className="gt-toast-title">{toast.title}</div>}
              {toast.description && <div className="gt-toast-desc">{toast.description}</div>}
            </div>
            <button 
              type="button" 
              className="gt-modal-close" 
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              style={{ padding: '2px' }}
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
