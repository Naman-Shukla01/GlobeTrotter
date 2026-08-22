import React, { useId } from 'react';

/**
 * Input primitive. Forwards ref, fully compatible with react-hook-form's register.
 * Uses React.useId() so each instance gets a stable, unique ID without random().
 */
export const Input = React.forwardRef(function Input({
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
}, ref) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={`gt-form-group ${className}`}>
      {label && <label htmlFor={inputId} className="gt-label">{label}</label>}
      <div className="gt-input-wrapper">
        {iconLeft && (
          <span className="gt-field-icon gt-field-icon--left">{iconLeft}</span>
        )}
        <input
          ref={ref}
          id={inputId}
          type={type}
          disabled={disabled}
          className={`gt-input ${error ? 'gt-input--error' : ''} ${iconLeft ? 'gt-input-icon-left' : ''} ${iconRight ? 'gt-input-icon-right' : ''}`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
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
      {error && (
        <span id={`${inputId}-error`} className="gt-error-text" role="alert">
          {error}
        </span>
      )}
      {!error && helperText && (
        <span id={`${inputId}-helper`} className="gt-helper-text">
          {helperText}
        </span>
      )}
    </div>
  );
});

export default Input;
