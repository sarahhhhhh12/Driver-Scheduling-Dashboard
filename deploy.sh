#!/bin/bash

# Driver Scheduling Dashboard Deployment Script

echo "🚀 Starting deployment process..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Run tests
echo "🧪 Running tests..."
npm test -- --watch=false --browsers=ChromeHeadless

# Build for production
echo "🏗️ Building for production..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully!"
    echo "📁 Build files are in the 'dist/driver-scheduling-dashboard' directory"
    echo ""
    echo "🌐 Deployment options:"
    echo "1. Netlify: Drag and drop the 'dist/driver-scheduling-dashboard' folder to netlify.com"
    echo "2. Vercel: Run 'vercel --prod' from the project root"
    echo "3. GitHub Pages: Push to GitHub and enable Pages in repository settings"
    echo "4. Any static hosting: Upload the contents of 'dist/driver-scheduling-dashboard'"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi

