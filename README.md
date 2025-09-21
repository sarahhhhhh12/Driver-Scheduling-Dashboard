# Driver Scheduling Dashboard

A modern Angular application for managing driver schedules and route assignments.

## Setup Instructions

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation & Running
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Open your browser and navigate to `http://localhost:4200`

### Build for Production
```bash
npm run build
```
The build artifacts will be stored in the `dist/driver-scheduling-dashboard/` directory.

### Deployment
- **Netlify**: Drag and drop the `dist/driver-scheduling-dashboard` folder to netlify.com
- **Vercel**: Run `vercel --prod` from the project root
- **GitHub Pages**: Push to GitHub and enable Pages in repository settings
- **Any static hosting**: Upload the contents of `dist/driver-scheduling-dashboard`

## Assumptions Made

1. **Data Storage**: Using browser localStorage for data persistence (no backend required)
2. **Driver Availability**: Drivers are either available or unavailable (binary state)
3. **Route Assignment**: One driver can be assigned to multiple routes, but one route can only have one driver
4. **Route Status**: Routes have simple statuses (unassigned, assigned, in_progress, completed, cancelled)
5. **Priority Levels**: Routes have 4 priority levels (low, medium, high, urgent)
6. **Scheduling**: Routes can have optional scheduled dates and times
7. **Browser Support**: Modern browsers with ES2022 support
8. **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop

## Features Implemented

### Core Features ✅
- **Driver Form**: Add new drivers with validation (name, email, phone, license number)
- **Route Form**: Add new routes with scheduling options (start/end locations, distance, duration, priority)
- **Dashboard**: Main overview with driver and route lists, assignment status, and statistics
- **Data Handling**: Local storage with mock JSON data service for persistence

### Bonus Features ✅
- **Calendar View**: Monthly calendar showing driver availability and route schedules
- **Search & Filter**: Real-time search across drivers and routes, filter by status and priority
- **Assignment Management**: Assign/unassign drivers to routes with real-time updates
- **Modern UI**: Responsive design with Tailwind-inspired styling and smooth interactions

### Technical Features ✅
- **Angular 17**: Latest Angular with standalone components
- **TypeScript**: Strong typing with interfaces and models
- **Reactive Forms**: Form validation and error handling
- **RxJS**: Reactive data management with observables
- **SCSS**: Modern styling with utility classes
- **Lazy Loading**: Route-based code splitting for optimal performance

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── dashboard/          # Main dashboard component
│   │   ├── driver-form/        # Driver creation form
│   │   ├── route-form/         # Route creation form
│   │   └── calendar/           # Calendar view component
│   ├── models/                 # TypeScript interfaces
│   ├── services/               # Data service for local storage
│   └── app.component.ts        # Root component
├── styles.scss                 # Global styles
└── index.html                  # Main HTML file
```

## Technologies Used

- Angular 17
- TypeScript
- SCSS
- RxJS
- Angular Reactive Forms
- Local Storage for data persistence

## Features Overview

### Driver Form
- Add new drivers with contact information
- Form validation and error handling
- Automatic redirect to dashboard after successful creation

### Route Form
- Create routes with start/end locations
- Set priority levels and scheduling
- Distance and duration tracking

### Dashboard
- Real-time statistics
- Driver and route listings
- Assignment management
- Search and filter functionality

### Calendar View
- Monthly calendar layout
- Driver availability visualization
- Route scheduling display
- Color-coded status indicators

## Data Storage

The application uses browser localStorage to persist data between sessions. All driver and route information is automatically saved and restored.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Running Tests

```bash
npm test
```

### Code Linting

```bash
ng lint
```

## License

This project is licensed under the MIT License.
