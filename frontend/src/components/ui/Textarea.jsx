import React from 'react';

export const Textarea = ({
  label,
  error,
  helperText,
  disabled = false,
  id,
  className = '',
  rows = 4,
  ...props
}) => {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`gt-form-group ${className}`}>
      {label && <label htmlFor={textareaId} className="gt-label">{label}</label>}
      <div className="gt-input-wrapper">
        <textarea
          id={textareaId}
          disabled={disabled}
          rows={rows}
          className={`gt-input gt-textarea ${error ? 'gt-input--error' : ''}`}
          {...props}
        />
      </div>
      {error && <span className="gt-error-text">{error}</span>}
      {!error && helperText && <span className="gt-helper-text">{helperText}</span>}
    </div>
  );
};

export default Textarea;
