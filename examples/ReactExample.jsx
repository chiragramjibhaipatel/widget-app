import React from 'react';
import { Widget } from 'my-widget'; // or '../dist/my-widget.es.js' for local testing

function App() {
  // You can control the API endpoint through props
  const apiEndpoint = 'https://jsonplaceholder.typicode.com/posts?_limit=5';
  
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1>My Widget - NPM Package Integration Example</h1>
      
      <div style={{ 
        background: '#f4f4f4', 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h2>Installation</h2>
        <pre style={{ 
          background: '#2d2d2d', 
          color: '#f8f8f2', 
          padding: '15px',
          borderRadius: '5px',
          overflowX: 'auto'
        }}>
          npm install my-widget
        </pre>
      </div>

      <div style={{ 
        background: '#f4f4f4', 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h2>Usage in React</h2>
        <pre style={{ 
          background: '#2d2d2d', 
          color: '#f8f8f2', 
          padding: '15px',
          borderRadius: '5px',
          overflowX: 'auto'
        }}>
{`import React from 'react';
import { Widget } from 'my-widget';

function App() {
  return (
    <div>
      {/* Your app content */}
      <Widget apiEndpoint="https://your-api.com/features" />
    </div>
  );
}

export default App;`}
        </pre>
      </div>

      <div style={{ 
        background: '#f4f4f4', 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h2>Usage with Vanilla JavaScript</h2>
        <pre style={{ 
          background: '#2d2d2d', 
          color: '#f8f8f2', 
          padding: '15px',
          borderRadius: '5px',
          overflowX: 'auto'
        }}>
{`import { init } from 'my-widget';

// Initialize widget in a specific container
const widget = init('#widget-container', {
  apiEndpoint: 'https://your-api.com/features'
});

// Later, if needed
widget.destroy();`}
        </pre>
      </div>

      <div style={{ 
        background: '#e8f4ff', 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h3>Widget Demo</h3>
        <p>The widget is now active on this page. Look for the floating button in the bottom-right corner!</p>
        <p>Click it to see the modal with data fetched from the API.</p>
      </div>

      {/* Render the widget */}
      <Widget apiEndpoint={apiEndpoint} />
    </div>
  );
}

export default App;
