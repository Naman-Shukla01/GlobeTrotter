import React from 'react';
import { Search, X } from 'lucide-react';

export const SearchInput = ({
  value = '',
  onChange,
  onClear,
  placeholder = 'Search...',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) => {
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      // Mock synthetic event if custom clear is not provided
      onChange({ target: { value: '' } });
    }
  };

  return (
    <div className={`gt-search-wrapper ${className}`}>
      <span className="gt-field-icon gt-field-icon--left">
        <Search size={16} />
      </span>
      <input
        type="text"
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        className={`gt-input gt-input-icon-left ${value || loading ? 'gt-input-icon-right' : ''}`}
        {...props}
      />
      {loading && (
        <span className="gt-field-icon gt-field-icon--right">
          <span className="gt-btn__spinner" style={{ color: 'var(--gt-color-text-secondary)' }} />
        </span>
      )}
      {!loading && value && (
        <span 
          className="gt-field-icon gt-field-icon--right" 
          onClick={handleClear}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleClear()}
          aria-label="Clear search"
        >
          <X size={16} />
        </span>
      )}
    </div>
  );
};

export default SearchInput;
