import React from 'react';

export const Badge = ({
  children,
  variant = 'neutral',
  showDot = false,
  className = '',
  ...props
}) => {
  return (
    <span className={`gt-badge gt-badge--${variant} ${className}`} {...props}>
      {showDot && <span className="gt-badge__dot" />}
      {children}
    </span>
  );
};

export default Badge;
