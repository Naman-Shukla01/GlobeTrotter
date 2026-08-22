import React, { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';

export const DatePicker = ({
  label,
  value, // string formatted as YYYY-MM-DD
  onChange,
  error,
  helperText,
  disabled = false,
  className = '',
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewDate, setViewDate] = useState(value ? new Date(value) : new Date());
  const containerRef = useRef(null);

  // Close calendar popover on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDaySelect = (day) => {
    const selectedDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    // Format as local YYYY-MM-DD
    const formatted = selectedDate.toLocaleDateString('sv-SE'); // sv-SE uses YYYY-MM-DD format
    if (onChange) {
      onChange(formatted);
    }
    setIsOpen(false);
  };

  const changeMonth = (offset) => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1));
  };

  // Generate calendar days
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 is Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Padding days for previous month
  const prevDays = [];
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    prevDays.push(null);
  }

  // Days in current month
  const monthDays = [];
  for (let i = 1; i <= daysInMonth; i++) {
    monthDays.push(i);
  }

  const allCalendarSlots = [...prevDays, ...monthDays];

  // Formatting display value
  const displayVal = value ? new Date(value).toLocaleDateString(undefined, { dateStyle: 'medium' }) : '';

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className={`gt-form-group ${className}`} ref={containerRef} {...props}>
      {label && <label className="gt-label">{label}</label>}
      <div className="gt-input-wrapper">
        <span className="gt-field-icon gt-field-icon--left">
          <CalendarIcon size={16} />
        </span>
        <input
          type="text"
          readOnly
          value={displayVal}
          placeholder="Select date..."
          disabled={disabled}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          className={`gt-input gt-input-icon-left ${error ? 'gt-input--error' : ''}`}
          style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
        />
        
        {isOpen && (
          <div className="gt-datepicker-popover">
            <div className="gt-calendar-header">
              <button 
                type="button" 
                className="gt-modal-close" 
                style={{ padding: '4px' }}
                onClick={() => changeMonth(-1)}
              >
                <ChevronLeft size={16} />
              </button>
              <span className="gt-helper-text" style={{ fontWeight: 'var(--gt-weight-semibold)' }}>
                {monthNames[month]} {year}
              </span>
              <button 
                type="button" 
                className="gt-modal-close" 
                style={{ padding: '4px' }}
                onClick={() => changeMonth(1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
            
            <div className="gt-calendar-grid">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                <div key={d} className="gt-calendar-day-name">{d}</div>
              ))}
              {allCalendarSlots.map((day, idx) => {
                if (day === null) {
                  return <div key={`empty-${idx}`} className="gt-calendar-day gt-calendar-day--muted" />;
                }
                
                const currentDate = new Date(year, month, day);
                const isSelected = value && new Date(value).toLocaleDateString('sv-SE') === currentDate.toLocaleDateString('sv-SE');
                
                return (
                  <button
                    key={`day-${day}`}
                    type="button"
                    onClick={() => handleDaySelect(day)}
                    className={`gt-calendar-day ${isSelected ? 'gt-calendar-day--selected' : ''}`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
      {error && <span className="gt-error-text">{error}</span>}
      {!error && helperText && <span className="gt-helper-text">{helperText}</span>}
    </div>
  );
};

export default DatePicker;
