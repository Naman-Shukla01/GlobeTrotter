import React, { useState } from 'react';

export const Avatar = ({
  src,
  alt = '',
  name = '',
  size = 'md',
  status, // 'online' | 'offline'
  className = '',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  const getInitials = (fullName) => {
    if (!fullName) return '';
    const parts = fullName.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div className={`gt-avatar gt-avatar--${size} ${className}`} {...props}>
      {src && !hasError ? (
        <img
          src={src}
          alt={alt || name}
          onError={() => setHasError(true)}
        />
      ) : (
        <span>{getInitials(name) || '?'}</span>
      )}
      
      {status && (
        <span 
          className={`gt-avatar-badge gt-avatar-badge--${status}`} 
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
};

export default Avatar;
