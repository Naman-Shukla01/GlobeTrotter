import React from 'react';

export const Select = ({
  label,
  error,
  helperText,
  disabled = false,
  options = [],
  id,
  className = '',
  placeholder,
  ...props
}) => {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`gt-form-group ${className}`}>
      {label && <label htmlFor={selectId} className="gt-label">{label}</label>}
      <div className="gt-input-wrapper">
        <select
          id={selectId}
          disabled={disabled}
          className={`gt-input gt-select ${error ? 'gt-input--error' : ''}`}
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
      {error && <span className="gt-error-text">{error}</span>}
      {!error && helperText && <span className="gt-helper-text">{helperText}</span>}
    </div>
  );
};

export default Select;
