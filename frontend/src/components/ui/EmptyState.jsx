import React from 'react';
import Button from './Button.jsx';

export const EmptyState = ({
  icon,
  title = 'No records found',
  description = 'There is currently no data matching your criteria.',
  actionText,
  onActionClick,
  className = '',
  ...props
}) => {
  return (
    <div className={`gt-empty-state ${className}`} {...props}>
      {icon && <div className="gt-empty-state-icon">{icon}</div>}
      <h3 className="gt-empty-state-title">{title}</h3>
      <p className="gt-empty-state-desc">{description}</p>
      {actionText && onActionClick && (
        <Button variant="primary" onClick={onActionClick}>
          {actionText}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
