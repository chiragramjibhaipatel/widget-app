import React from 'react';
import ReactDOM from 'react-dom/client';
import Widget from './components/Widget';

// Export the component for npm usage
export { Widget };

// Function to initialize the widget for script tag usage
export function init(selector = '#my-widget', config = {}) {
  const container = document.querySelector(selector);
  if (!container) {
    console.error(`Widget container not found: ${selector}`);
    return;
  }
  
  const root = ReactDOM.createRoot(container);
  root.render(<Widget {...config} />);
  
  return {
    destroy: () => root.unmount()
  };
}

// Default export for convenience
export default Widget;
