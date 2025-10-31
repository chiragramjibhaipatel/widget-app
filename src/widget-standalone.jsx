import React from 'react';
import ReactDOM from 'react-dom/client';
import Widget from './Widget';

// Auto-initialize the widget when script loads
(function() {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWidget);
  } else {
    initializeWidget();
  }
  
  function initializeWidget() {
    // Create a container for the widget if it doesn't exist
    let container = document.getElementById('my-widget-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'my-widget-container';
      document.body.appendChild(container);
    }
    
    // Get configuration from script tag or window object
    const scriptTag = document.currentScript || document.querySelector('script[src*="my-widget"]');
    const apiEndpoint = scriptTag?.getAttribute('data-api-endpoint') || 
                       window.myWidgetConfig?.apiEndpoint || 
                       'https://www.something.com/api/features';
    
    // Render the widget
    const root = ReactDOM.createRoot(container);
    root.render(<Widget apiEndpoint={apiEndpoint} />);
    
    // Expose destroy method globally
    window.myWidget = {
      destroy: () => root.unmount(),
      updateConfig: (config) => {
        root.render(<Widget {...config} />);
      }
    };
  }
})();
