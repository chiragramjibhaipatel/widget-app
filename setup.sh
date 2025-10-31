#!/bin/bash

# Widget App Quick Setup Script
echo "🚀 Setting up My Widget App..."
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install Node.js and npm first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the widget
echo ""
echo "🔨 Building widget distributions..."
npm run build:all

# Success message
echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Test locally:     npm run dev"
echo "2. Open test page:   open test.html"
echo "3. Build for prod:   npm run build:all"
echo ""
echo "📦 Distribution files:"
echo "- NPM package:       dist/"
echo "- Script tag:        dist-standalone/my-widget.standalone.js"
echo ""
echo "Happy coding! 🎉"
