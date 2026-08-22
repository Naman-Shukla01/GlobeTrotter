import React, { useId } from 'react';

/**
 * Textarea primitive. Forwards ref, fully compatible with react-hook-form's register.
 */
export const Textarea = React.forwardRef(function Textarea({
  label,
  error,
  helperText,
  disabled = false,
  id,
  className = '',
  rows = 4,
  ...props
}, ref) {
  const generatedId = useId();
  const textareaId = id || generatedId;

  return (
    <div className={`gt-form-group ${className}`}>
      {label && <label htmlFor={textareaId} className="gt-label">{label}</label>}
      <div className="gt-input-wrapper">
        <textarea
          ref={ref}
          id={textareaId}
          disabled={disabled}
          rows={rows}
          className={`gt-input gt-textarea ${error ? 'gt-input--error' : ''}`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${textareaId}-error` : undefined}
          {...props}
        />
      </div>
      {error && (
        <span id={`${textareaId}-error`} className="gt-error-text" role="alert">
          {error}
        </span>
      )}
      {!error && helperText && <span className="gt-helper-text">{helperText}</span>}
    </div>
  );
});

export default Textarea;
