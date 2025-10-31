# My Widget

A customizable, embeddable widget that displays data from your API in a beautiful modal interface. Can be integrated via script tag or npm package.

## Features

- 🎯 Floating action button in bottom-right corner
- 🎨 Beautiful, responsive modal interface
- 🔄 Auto-fetch data from your API endpoint
- 📦 Dual distribution: Script tag or NPM package
- ⚡ Lightweight and performant
- 🎨 Customizable API endpoint
- 🔄 Refresh functionality
- 📱 Mobile responsive

## Installation

### Method 1: Script Tag (Easiest)

Add this script tag to your HTML:

```html
<script src="https://your-cdn.com/my-widget.standalone.js"></script>
```

With custom API endpoint:

```html
<script 
  src="https://your-cdn.com/my-widget.standalone.js"
  data-api-endpoint="https://your-api.com/features">
</script>
```

### Method 2: NPM Package

```bash
npm install my-widget
```

Or with yarn:

```bash
yarn add my-widget
```

## Usage

### Script Tag Usage

The widget automatically initializes when the script loads:

```html
<!DOCTYPE html>
<html>
<head>
  <title>Your Page</title>
</head>
<body>
  <!-- Your content -->
  
  <!-- Widget script -->
  <script src="path/to/my-widget.standalone.js"></script>
</body>
</html>
```

#### Configuration Options

1. Via data attribute:
```html
<script 
  src="path/to/my-widget.standalone.js"
  data-api-endpoint="https://your-api.com/features">
</script>
```

2. Via global config:
```html
<script>
  window.myWidgetConfig = {
    apiEndpoint: 'https://your-api.com/features'
  };
</script>
<script src="path/to/my-widget.standalone.js"></script>
```

#### Programmatic Control

```javascript
// Update configuration
window.myWidget.updateConfig({
  apiEndpoint: 'https://new-api.com/features'
});

// Destroy widget
window.myWidget.destroy();
```

### NPM Package Usage

#### In React

```jsx
import React from 'react';
import { Widget } from 'my-widget';

function App() {
  return (
    <div>
      <h1>My Application</h1>
      <Widget apiEndpoint="https://your-api.com/features" />
    </div>
  );
}

export default App;
```

#### In Vanilla JavaScript

```javascript
import { init } from 'my-widget';

// Initialize widget
const widget = init('#widget-container', {
  apiEndpoint: 'https://your-api.com/features'
});

// Destroy when needed
widget.destroy();
```

#### In Vue.js

```vue
<template>
  <div>
    <div id="widget-container"></div>
  </div>
</template>

<script>
import { init } from 'my-widget';

export default {
  mounted() {
    this.widget = init('#widget-container', {
      apiEndpoint: 'https://your-api.com/features'
    });
  },
  beforeUnmount() {
    if (this.widget) {
      this.widget.destroy();
    }
  }
};
</script>
```

## API Response Format

The widget can handle various API response formats:

### Array of Objects
```json
[
  {
    "name": "Feature 1",
    "description": "Description of feature 1"
  },
  {
    "name": "Feature 2", 
    "description": "Description of feature 2"
  }
]
```

### Object
```json
{
  "features": [
    "Feature 1",
    "Feature 2"
  ],
  "total": 2
}
```

### Array of Strings
```json
["Feature 1", "Feature 2", "Feature 3"]
```

## Development

### Setup

```bash
# Clone the repository
git clone <your-repo>

# Install dependencies
cd widget-app
npm install

# Start development server
npm run dev
```

### Build

```bash
# Build library for npm
npm run build

# Build standalone version (includes React)
npm run build:standalone

# Build both versions
npm run build:all
```

### Project Structure

```
widget-app/
├── src/
│   ├── Widget.jsx          # Main widget component
│   ├── Widget.css          # Widget styles
│   ├── widget.jsx          # NPM package entry
│   └── widget-standalone.jsx # Script tag entry
├── examples/
│   ├── script-tag.html     # Script tag example
│   └── ReactExample.jsx    # React usage example
├── dist/                   # NPM distribution files
├── dist-standalone/        # Script tag distribution
└── package.json
```

## Configuration

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `apiEndpoint` | `string` | `'https://www.something.com/api/features'` | The API endpoint to fetch data from |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Styling

The widget uses scoped CSS classes to avoid conflicts with your site's styles. All widget classes are prefixed with `widget-`.

## CORS Considerations

Make sure your API endpoint has proper CORS headers configured to allow requests from the domains where your widget will be embedded:

```javascript
// Example CORS headers for your API
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

## Publishing

To publish to npm:

```bash
# Build the library
npm run build:all

# Update version
npm version patch  # or minor/major

# Publish to npm
npm publish
```

To use via CDN, upload the `dist-standalone/my-widget.standalone.js` file to your CDN.

## License

MIT

## Support

For issues and feature requests, please [create an issue](https://github.com/your-username/your-repo/issues).
