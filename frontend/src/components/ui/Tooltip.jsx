import React from 'react';

export const Tooltip = ({
  content,
  children,
  position = 'top',
  className = '',
  ...props
}) => {
  return (
    <div className={`gt-tooltip-wrapper ${className}`} {...props}>
      {children}
      <div className={`gt-tooltip-bubble gt-tooltip--${position}`} role="tooltip">
        {content}
      </div>
    </div>
  );
};

export default Tooltip;
