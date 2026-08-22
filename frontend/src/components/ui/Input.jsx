import React from 'react';

export const Input = ({
  label,
  error,
  helperText,
  disabled = false,
  iconLeft,
  iconRight,
  onIconRightClick,
  id,
  type = 'text',
  className = '',
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`gt-form-group ${className}`}>
      {label && <label htmlFor={inputId} className="gt-label">{label}</label>}
      <div className="gt-input-wrapper">
        {iconLeft && (
          <span className="gt-field-icon gt-field-icon--left">{iconLeft}</span>
        )}
        <input
          id={inputId}
          type={type}
          disabled={disabled}
          className={`gt-input ${error ? 'gt-input--error' : ''} ${iconLeft ? 'gt-input-icon-left' : ''} ${iconRight ? 'gt-input-icon-right' : ''}`}
          {...props}
        />
        {iconRight && (
          <span 
            className="gt-field-icon gt-field-icon--right"
            onClick={onIconRightClick}
            style={{ cursor: onIconRightClick ? 'pointer' : 'default' }}
          >
            {iconRight}
          </span>
        )}
      </div>
      {error && <span className="gt-error-text">{error}</span>}
      {!error && helperText && <span className="gt-helper-text">{helperText}</span>}
    </div>
  );
};

export default Input;
