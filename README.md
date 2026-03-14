# Life Dashboard – AI Control Panel for Life

A modern AI-powered web application that helps users manage their entire life from one intelligent dashboard.

## Features

- **AI Daily Assistant** – Personalized daily summaries with sleep analysis, productivity suggestions, and motivational insights
- **Health Dashboard** – Track sleep, steps, calories, workouts, and stress levels
- **Finance Dashboard** – Monitor income, expenses, savings, and financial goals
- **Productivity Dashboard** – Task management, project tracking, and calendar integration
- **Goals & Habits Tracker** – Set goals and build habits with visual progress tracking
- **Learning Tracker** – Track courses, reading, and study time with AI recommendations
- **Life Score System** – Holistic life balance scoring across all categories
- **AI Pattern Detection** – Discover behavioral insights from historical data
- **Daily Life Planner** – AI-generated optimal daily schedules
- **AI Chat Assistant** – Interactive AI assistant for life management queries

## Tech Stack

- **Frontend:** React 18 + Vite, Tailwind CSS, Recharts
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **AI:** OpenAI API integration
- **Icons:** Lucide React

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string
- OpenAI API key (optional, for AI features)

### Installation

```bash
npm run install-all
```

### Configuration

Create `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/life-dashboard
OPENAI_API_KEY=your_openai_api_key_here
JWT_SECRET=your_jwt_secret_here
```

### Development

```bash
npm run dev
```

This starts both the client (port 5173) and server (port 5000) concurrently.

## Architecture

```
life-dashboard/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Dashboard modules
│   │   ├── services/    # API service layer
│   │   └── store/       # State management
│   └── ...
├── server/          # Express backend
│   ├── routes/      # API routes
│   ├── models/      # Mongoose models
│   ├── services/    # Business logic & AI
│   └── ...
└── package.json     # Root scripts
```
