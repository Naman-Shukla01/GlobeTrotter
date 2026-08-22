import React from 'react';
import { AlertCircle } from 'lucide-react';
import Button from './Button.jsx';

export const ErrorState = ({
  title = 'Something went wrong',
  description = 'We encountered an error loading this content. Please try again.',
  error, // Can pass raw error for debugging but we sanitize it for the user
  onRetry,
  className = '',
  ...props
}) => {
  // Never expose raw database or backend trace errors
  const userFriendlyDesc = error && error.message && !error.message.includes('Sequelize') && !error.message.includes('Database')
    ? error.message
    : description;

  return (
    <div className={`gt-error-state ${className}`} {...props}>
      <div className="gt-error-state-icon">
        <AlertCircle size={32} />
      </div>
      <h3 className="gt-error-state-title">{title}</h3>
      <p className="gt-error-state-desc">{userFriendlyDesc}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} size="sm">
          Retry Connection
        </Button>
      )}
    </div>
  );
};

export default ErrorState;
