import React from 'react';
import { ChevronRight } from 'lucide-react';

export const Breadcrumb = ({
  items = [], // array of { label, href, onClick }
  separator = <ChevronRight size={12} />,
  className = '',
  ...props
}) => {
  return (
    <nav className={`gt-breadcrumb-nav ${className}`} aria-label="Breadcrumb" {...props}>
      <ol className="gt-breadcrumb-list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          
          return (
            <React.Fragment key={index}>
              {index > 0 && (
                <span className="gt-breadcrumb-separator" aria-hidden="true">
                  {separator}
                </span>
              )}
              <li className={`gt-breadcrumb-item ${isLast ? 'gt-breadcrumb-item--active' : ''}`}>
                {isLast ? (
                  <span aria-current="page">{item.label}</span>
                ) : item.onClick ? (
                  <button 
                    type="button" 
                    onClick={item.onClick}
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', font: 'inherit' }}
                  >
                    {item.label}
                  </button>
                ) : (
                  <a href={item.href || '#'}>{item.label}</a>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
