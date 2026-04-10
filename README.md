# Productivity Tracker

A comprehensive productivity tracking application with browser extension, client dashboard, and backend server.

## Structure

- `client/` - React frontend with dashboard and components
- `server/` - Node.js/Express backend with MongoDB models
- `extension/` - Chrome browser extension for activity tracking

## Features

- Activity tracking and monitoring
- User authentication with JWT
- Real-time productivity dashboard
- Browser extension for automatic activity logging
- MongoDB database for data persistence

## Setup

### Server
```bash
cd server
npm install
npm start
```

### Client
```bash
cd client
npm install
npm start
```

### Browser Extension
1. Open Chrome and navigate to `chrome://extensions`
2. Enable "Developer mode"
3. Click "Load unpacked" and select the `extension/` folder

## Database Models

- `User` - User authentication and profiles
- `Activity` - Track user activities and logs

## API Routes

- `/routes/auth.js` - Authentication endpoints
- `/routes/activity.js` - Activity tracking endpoints
