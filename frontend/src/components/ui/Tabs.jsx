import React, { useState } from 'react';

export const Tabs = ({
  tabs = [], // array of { id, label, content }
  defaultTabId,
  onChange,
  className = '',
  ...props
}) => {
  const [activeTabId, setActiveTabId] = useState(defaultTabId || tabs[0]?.id);

  const handleTabClick = (tabId) => {
    setActiveTabId(tabId);
    if (onChange) {
      onChange(tabId);
    }
  };

  const activeTabContent = tabs.find((tab) => tab.id === activeTabId)?.content;

  return (
    <div className={`gt-tabs-container ${className}`} {...props}>
      <div className="gt-tabs-list" role="tablist">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleTabClick(tab.id)}
              className={`gt-tab-trigger ${isActive ? 'gt-tab-trigger--active' : ''}`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div className="gt-tab-panel" role="tabpanel">
        {activeTabContent}
      </div>
    </div>
  );
};

export default Tabs;
