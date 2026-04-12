# Productivity Tracker

A comprehensive productivity tracking application with browser extension, client dashboard, and backend server.


*COMPANY*: CODTECH IT SOLUTIONS

*NAME*: RUPAK KUMAR

*INTERN ID*: CTIS7748

*DOMAIN*: MEARN STACK WEB DEVELOPMENT

*DURATION*: 6 WEEKS

*MENTOR*: NEELA SANTOSH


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
Productivity Tracker Chrome Extension (MERN + Real-Time Dashboard)

The Productivity Tracker Chrome Extension is a powerful and intelligent tool designed to help users monitor, analyze, and improve their daily web usage habits. In today’s digital world, where distractions are just a click away, this extension acts as a personal productivity assistant by tracking time spent on different websites, blocking unproductive platforms, and providing insightful analytics through a modern dashboard.

At its core, the extension seamlessly integrates with the browser and automatically tracks the time a user spends on each website. Whether it is educational platforms, work-related tools, or distracting sites like social media, the system records every interaction in real time. This allows users to gain a clear understanding of how their time is distributed across the web without requiring any manual input.

One of the key features of this product is its ability to identify and block distracting websites. Users can define a list of sites that negatively impact their productivity, such as video streaming or social media platforms. When these sites are accessed, the extension redirects the user to a custom “Blocked” page, reinforcing focus and discipline. This feature is especially useful for students, professionals, and remote workers who need to maintain concentration during important tasks.

The extension is backed by a robust MERN stack architecture (MongoDB, Express.js, React, Node.js), ensuring scalability and performance. All user activity data is securely stored in a database, allowing users to access their productivity reports anytime and from any device. The inclusion of a user authentication system ensures that data remains private and synchronized across multiple sessions.

A standout aspect of the system is the real-time dashboard powered by Socket.io. The dashboard, built using React, provides a visually appealing interface where users can view their browsing statistics. It displays data in the form of cards and charts, showing the amount of time spent on each website. The real-time synchronization ensures that as soon as activity is recorded, it is instantly reflected on the dashboard without requiring a page refresh.

The user interface is designed with a modern and minimalistic approach, featuring a clean layout, responsive design, and intuitive navigation. The Chrome extension popup offers quick access to basic statistics, while the full dashboard provides deeper insights such as daily trends, usage patterns, and productivity summaries. This dual-interface system ensures both convenience and detailed analysis.

In addition to tracking and blocking features, the product can be extended with advanced capabilities such as goal setting, notifications, and AI-based productivity suggestions. For example, users can set daily time limits for specific websites or receive alerts when they exceed their usage thresholds. These enhancements transform the tool from a simple tracker into a comprehensive productivity management system.

Overall, the Productivity Tracker Chrome Extension is an innovative solution for anyone looking to take control of their digital habits. By combining real-time tracking, intelligent blocking, and data-driven insights, it empowers users to make informed decisions about how they spend their time online. Its scalable architecture and modern design make it suitable for both personal use and professional environments, making it a valuable addition to any productivity toolkit.


#OUTPUT

<img width="1412" height="549" alt="Image" src="https://github.com/user-attachments/assets/fa45fc5c-e459-4576-a89e-8ea94887519c" />
