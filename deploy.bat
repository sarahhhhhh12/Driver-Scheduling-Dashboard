@echo off
echo 🚀 Starting deployment process...

echo 📦 Installing dependencies...
call npm install

echo 🧪 Running tests...
call npm test -- --watch=false --browsers=ChromeHeadless

echo 🏗️ Building for production...
call npm run build

if %errorlevel% equ 0 (
    echo ✅ Build completed successfully!
    echo 📁 Build files are in the 'dist/driver-scheduling-dashboard' directory
    echo.
    echo 🌐 Deployment options:
    echo 1. Netlify: Drag and drop the 'dist/driver-scheduling-dashboard' folder to netlify.com
    echo 2. Vercel: Run 'vercel --prod' from the project root
    echo 3. GitHub Pages: Push to GitHub and enable Pages in repository settings
    echo 4. Any static hosting: Upload the contents of 'dist/driver-scheduling-dashboard'
) else (
    echo ❌ Build failed. Please check the errors above.
    exit /b 1
)

