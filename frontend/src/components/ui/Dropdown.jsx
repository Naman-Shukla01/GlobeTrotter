import React, { useState, useEffect, useRef } from 'react';

export const Dropdown = ({
  trigger,
  items = [], // array of { label, onClick, divider, danger, icon }
  className = '',
  align = 'right',
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleItemClick = (onClickAction) => {
    setIsOpen(false);
    if (onClickAction) {
      onClickAction();
    }
  };

  return (
    <div className={`gt-dropdown-wrapper ${className}`} ref={dropdownRef} {...props}>
      <div onClick={() => setIsOpen(!isOpen)} style={{ display: 'inline-flex' }}>
        {trigger}
      </div>
      
      {isOpen && (
        <div 
          className="gt-dropdown-menu" 
          style={{ 
            right: align === 'right' ? 0 : 'auto',
            left: align === 'left' ? 0 : 'auto'
          }}
        >
          {items.map((item, idx) => {
            if (item.divider) {
              return <div key={`div-${idx}`} className="gt-dropdown-divider" />;
            }
            return (
              <button
                key={`item-${idx}`}
                type="button"
                className={`gt-dropdown-item ${item.danger ? 'gt-dropdown-item--danger' : ''}`}
                onClick={() => handleItemClick(item.onClick)}
              >
                {item.icon && <span style={{ display: 'inline-flex' }}>{item.icon}</span>}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
