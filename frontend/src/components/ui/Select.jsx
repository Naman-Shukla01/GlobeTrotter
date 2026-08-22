import React, { useId } from 'react';

/**
 * Select primitive. Forwards ref, fully compatible with react-hook-form's register.
 */
export const Select = React.forwardRef(function Select({
  label,
  error,
  helperText,
  disabled = false,
  options = [],
  id,
  className = '',
  placeholder,
  ...props
}, ref) {
  const generatedId = useId();
  const selectId = id || generatedId;

  return (
    <div className={`gt-form-group ${className}`}>
      {label && <label htmlFor={selectId} className="gt-label">{label}</label>}
      <div className="gt-input-wrapper">
        <select
          ref={ref}
          id={selectId}
          disabled={disabled}
          className={`gt-input gt-select ${error ? 'gt-input--error' : ''}`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${selectId}-error` : undefined}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {error && (
        <span id={`${selectId}-error`} className="gt-error-text" role="alert">
          {error}
        </span>
      )}
      {!error && helperText && <span className="gt-helper-text">{helperText}</span>}
    </div>
  );
});

export default Select;
