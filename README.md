EventHub - Event Planning Application
A full-stack event planning web application where users can create, manage, and RSVP to events. Built with React, Node.js, Express, and MongoDB.
🎯 Features

User Authentication: Secure signup/login with JWT tokens
Event Management: Create, edit, and delete events
RSVP System: Respond to events with Attending/Maybe/Not Attending
Weather Integration: View weather forecasts for event dates
Guest Lists: Track who's coming to your events
Responsive Design: Works on desktop, tablet, and mobile devices

🛠️ Tech Stack
Frontend:
React
React Router
Axios
CSS3

Backend:
Node.js
Express.js
MongoDB with Mongoose
JWT Authentication
bcrypt for password hashing

External APIs:

OpenWeatherMap API (for weather forecasts)

📋 Prerequisites
Before running this project, make sure you have:

Node.js (v14 or higher) - Download here
MongoDB Atlas account (free) - Sign up here OR
MongoDB installed locally - Download here
OpenWeatherMap API key (free) - Get key here

🚀 Installation
1. Clone the Repository
bashgit clone <your-repo-url>
cd eventhub
2. Backend Setup
bash# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
# Copy the contents below into backend/.env
backend/.env
envPORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key_change_in_production
WEATHER_API_KEY=your_openweathermap_api_key
NODE_ENV=development
To get MongoDB URI:

MongoDB Atlas (Cloud): Go to your cluster → Connect → Connect your application → Copy connection string
Local MongoDB: Use mongodb://localhost:27017/eventhub

To get Weather API Key:

Sign up at https://openweathermap.org/api
Navigate to API keys section
Copy your API key

3. Frontend Setup
bash# Open a new terminal
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Create .env file
# Copy the contents below into frontend/.env
frontend/.env
envREACT_APP_API_URL=http://localhost:5000
▶️ Running the Application
You need to run both backend and frontend simultaneously.
Terminal 1 - Backend
bashcd backend
npm run dev

You should see:
🚀 Server running on port 5000
✅ MongoDB Connected
Terminal 2 - Frontend
bashcd frontend
npm start

The application will automatically open at `http://localhost:3000`

## 📱 Using the Application

1. **Sign Up**: Create a new account on the signup page
2. **Login**: Log in with your credentials
3. **Create Event**: Click "Create Event" and fill in event details
4. **View Events**: Browse all events on your dashboard
5. **RSVP**: Click on any event and select your RSVP status
6. **Manage Events**: Edit or delete events you created
7. **View Weather**: Check weather forecasts for upcoming events

## 📁 Project Structure
eventhub/
├── backend/
│   ├── models/           # Database schemas
│   │   ├── User.js
│   │   ├── Event.js
│   │   └── RSVP.js
│   ├── routes/           # API endpoints
│   │   ├── auth.js
│   │   ├── events.js
│   │   ├── rsvps.js
│   │   └── weather.js
│   ├── middleware/       # Authentication middleware
│   │   └── auth.js
│   ├── server.js         # Main server file
│   ├── .env              # Environment variables
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/   # Reusable components
    │   │   ├── Navbar.jsx
    │   │   ├── EventCard.jsx
    │   │   ├── RSVPButton.jsx
    │   │   └── WeatherWidget.jsx
    │   ├── pages/        # Page components
    │   │   ├── Landing.jsx
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── CreateEvent.jsx
    │   │   ├── EditEvent.jsx
    │   │   └── EventDetails.jsx
    │   ├── context/      # React Context
    │   │   └── AuthContext.jsx
    │   ├── services/     # API configuration
    │   │   └── api.js
    │   ├── App.js
    │   └── index.js
    ├── .env              # Environment variables
    └── package.json


🙏 Acknowledgments

Code Blossom Curriculum
OpenWeatherMap API for weather data
MongoDB Atlas for database hosting

Enjoy using EventHub! 🎉

GET /api/events - Get all events
GET /api/events/my-events - Get user's created events
