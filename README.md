# Expense Tracker

A modern, full-stack expense tracking platform built with cutting-edge technologies and best practices. Manage your expenses, track income, and visualize your financial data with an intuitive interface and powerful features.

## 🚀 Project Overview

Expense Tracker is a comprehensive solution for managing your personal finances:

- **Web Client** - Full-featured expense tracking dashboard
- **Backend Server** - RESTful API with comprehensive financial management features
- Track expenses and income with detailed categorization
- Beautiful data visualization with charts and analytics
- Multiple language support (English & Arabic)
- Secure authentication with JWT tokens
- Image uploads for profile customization
- Advanced filtering and search capabilities

## 🏗️ Architecture

```
Expense Tracker/
├── frontend/        # React + Vite Frontend Application
└── backend/         # Node.js + Express API Backend
```

## 🛠️ Technology Stack

### Frontend

- **Client Website**: React 19 + TypeScript + Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Data Visualization**: Recharts
- **Authentication**: JWT with secure token management
- **Internationalization**: i18next (English & Arabic)
- **UI Notifications**: React Hot Toast
- **Utilities**: React Router, Moment.js, React Icons, Emoji Picker

### Backend

- **Server**: Node.js + Express.js
- **Database**: MongoDB with Mongoose ORM
- **Authentication**: JWT (JSON Web Tokens) with refresh token rotation
- **Image Processing**: Sharp for image resizing and optimization
- **File Upload**: Multer for handling file uploads
- **Data Validation**: Express Validator
- **API Structure**: RESTful endpoints for all resources
- **Security**: CORS, Rate Limiting, Bcrypt password hashing
- **Logging**: Morgan HTTP logger

## 🔐 Authentication (JWT)

This project uses **JWT (JSON Web Tokens)** for secure user authentication and session management.

JWT provides:

- User sign-up and sign-in
- Secure token generation and validation
- Refresh token for session extension
- Protected API routes with middleware
- Stateless authentication
- Secure password hashing with Bcrypt

### Authentication Flow

```
User signs up/logs in
    ↓
Credentials validated
    ↓
JWT tokens generated (Access + Refresh)
    ↓
Tokens stored in client (HTTP-only cookies)
    ↓
Client sends token with API requests
    ↓
Express backend verifies token
    ↓
Protected API route executes
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB (local or cloud-hosted like MongoDB Atlas)

### 1. Clone the Repository

```bash
cd "Expense Tracker"
```

#### 🔧 Configuration

#### Environment Variables

#### Server (.env)

Create a `.env` file in the `backend` directory:

```bash
# Server Configuration
NODE_ENV=development
PORT=5000

# Database
MONGO_URI=mongodb://localhost:27017/expense-tracker
# Or for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/expense-tracker

# JWT
JWT_SECRET=your_jwt_secret_key_here
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key_here
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d
```

#### Client (.env)

Create a `.env.local` file in the `frontend` directory:

```bash
# API Configuration
VITE_BACKEND_BASE_URL=http://localhost:8000
```

### 2. Setup Backend Server

```bash
cd backend
npm install
npm run dev  # Starts on http://localhost:8000
```

The backend also includes:

- Automatic folder creation for uploads
- Image processing and optimization
- Database connection with automatic reconnection
- Error handling middleware
- Request logging

### 3. Setup Client Website

```bash
cd frontend
npm install
npm run dev  # Starts on http://localhost:5173
```

## 📱 Application Details

### 🌐 Client Website (Port 5173)

**Purpose**: Full-featured personal finance management interface

- **Technology**: React 19 + TypeScript + Tailwind CSS + Vite
- **Features**:
  - 📊 Dashboard with financial overview
  - 💰 Expense tracking and management
  - 💵 Income tracking and management
  - 📈 Data visualization with interactive charts
  - 👤 User profile management
  - 🖼️ Profile photo customization
  - 🌍 Multi-language support (English & Arabic)
  - 🔍 Advanced filtering and search
  - 📱 Fully responsive design
  - 🎨 Beautiful and intuitive UI
- **Access**: `http://localhost:5173`
- **Start Command**: `npm run dev`

### 🔧 Backend Server (Port 8000)

**Purpose**: RESTful API for expense tracking operations

- **Technology**: Node.js + Express + MongoDB + Mongoose
- **Features**:
  - User authentication and authorization
  - Expense CRUD operations
  - Income CRUD operations
  - Dashboard analytics and statistics
  - User profile management
  - Image upload and processing
  - Advanced data filtering and search
  - JWT token management
  - Rate limiting for security
  - Comprehensive error handling
  - Request validation
- **Access**: `http://localhost:8000`
- **Start Command**: `npm run dev`

## 📋 Features Overview

### Personal Finance Management

- 📊 Dashboard with comprehensive financial overview
- 💰 Expense Tracking (Create, Update, Delete)
- 💵 Income Tracking (Create, Update, Delete)
- 📈 Interactive Charts and Visualizations
- 🏷️ Category-based Organization
- 🔍 Search & Filtering Capabilities
- 📅 Date Range Filtering
- 💾 Transaction History
- 📊 Monthly Statistics and Analytics
- 🎯 Financial Insights and Reports

### User Management

- 👤 User Authentication (Sign Up, Sign In)
- 👥 User Profiles
- 📸 Profile Photo Upload & Management
- 🔐 Secure Password Management
- 🔄 Session Management with Refresh Tokens
- 🚪 Secure Logout

### Localization

- 🌍 Multi-Language Support
  - English (EN)
  - العربية (AR)
- 🔄 Seamless Language Switching
- 📝 Bilingual UI components

## 🗂️ Project Structure

### Client Side (`/frontend`)

```
src/
├── app/                    # Redux store configuration
├── assets/                 # Static assets and images
├── components/             # Reusable React components
│   ├── cards/             # Card components
│   ├── charts/            # Chart components
│   ├── dashboard/         # Dashboard-specific components
│   ├── expense/           # Expense page components
│   ├── income/            # Income page components
│   ├── inputs/            # Form input components
│   └── layouts/           # Layout components (Navbar, Sidebar)
├── context/               # React Context setup
├── features/              # Feature modules (Redux slices)
│   ├── auth/             # Authentication logic
│   ├── dashboard/        # Dashboard state
│   ├── expense/          # Expense state
│   └── income/           # Income state
├── hooks/                # Custom React hooks
├── utils/                # Utility functions
├── App.tsx              # Main App component
├── i18n.ts              # i18next configuration
└── main.tsx             # Application entry point
```

### Server Side (`/backend`)

```
├── config/                # Configuration files
│   ├── database.js       # MongoDB connection
│   ├── corsOptions.js    # CORS configuration
│   └── allowedOrigins.js # Allowed origin domains
├── controllers/           # Business logic
│   ├── auth.js           # Authentication logic
│   ├── dashboard.js      # Dashboard statistics
│   ├── expense.js        # Expense operations
│   ├── income.js         # Income operations
│   └── index.js
├── middleware/            # Express middleware
│   ├── auth.js           # JWT verification
│   ├── errorHandler.js   # Global error handling
│   ├── logger.js         # Request logging
│   ├── loginLimiter.js   # Rate limiting
│   ├── uploadImage.js    # Image upload handling
│   ├── validator.js      # Request validation
│   └── validators/       # Field validation schemas
├── models/                # Mongoose schemas
│   ├── User.js           # User model
│   ├── Expense.js        # Expense model
│   └── Income.js         # Income model
├── routes/                # API endpoints
│   ├── auth.js           # Authentication routes
│   ├── dashboard.js      # Dashboard routes
│   ├── expense.js        # Expense routes
│   ├── income.js         # Income routes
│   └── index.js
├── uploads/               # User-uploaded files
│   └── users/            # User profile images
├── utils/                 # Utility functions
│   ├── ApiError.js       # Custom error class
│   ├── ApiFeatures.js    # Query filtering & pagination
│   ├── generateToken.js  # JWT token generation
│   └── generateRefreshToken.js
├── public/                # Static files
├── logs/                  # Application logs
├── index.js              # Server entry point
└── package.json          # Dependencies
```

## 🚀 Deployment

### Development

All applications are configured for local development with hot reload enabled:

- **Frontend**: Runs on `http://localhost:5173` (Vite)
- **Backend**: Runs on `http://localhost:8000`
- **Database**: MongoDB (configure via `.env`)

### Production

Ready for deployment on:

- **Frontend**: Vercel, Netlify, GitHub Pages, or any static hosting
- **Backend**: Railway, Render, DigitalOcean, AWS, Heroku
- **Database**: MongoDB Atlas, AWS DocumentDB, or managed MongoDB service

#### Build Frontend for Production

```bash
cd frontend
npm run build
```

The compiled files will be in the `dist/` directory, ready to be served.

## 🤝 Contributing

1. Create your feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📊 API Documentation

### Authentication Endpoints

```
POST   /api/auth/signup      - Register new user
POST   /api/auth/login       - Login user
POST   /api/auth/logout      - Logout user
POST   /api/auth/refresh     - Refresh access token
GET    /api/auth/me          - Get current user profile
```

### Expense Endpoints

```
GET    /api/expenses         - Get all expenses
POST   /api/expenses         - Create new expense
GET    /api/expenses/:id     - Get expense details
PUT    /api/expenses/:id     - Update expense
DELETE /api/expenses/:id     - Delete expense
GET    /api/expenses/search  - Search expenses
```

### Income Endpoints

```
GET    /api/income           - Get all income entries
POST   /api/income           - Create new income entry
GET    /api/income/:id       - Get income details
PUT    /api/income/:id       - Update income entry
DELETE /api/income/:id       - Delete income entry
GET    /api/income/search    - Search income entries
```

### Dashboard Endpoints

```
GET    /api/dashboard/stats  - Get financial statistics
GET    /api/dashboard/chart  - Get chart data
GET    /api/dashboard/summary - Get financial summary
```

## 🛠️ Building & Running

### Scripts

#### Frontend

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

#### Backend

```bash
npm run dev       # Start development server with nodemon
npm start         # Start production server
```

## 🔒 Security Features

- ✅ JWT-based authentication with secure tokens
- ✅ Bcrypt password hashing
- ✅ HTTP-only cookies for token storage
- ✅ CORS protection
- ✅ Rate limiting on authentication endpoints
- ✅ Request validation with Express Validator
- ✅ Secure image upload and processing
- ✅ Error handling without exposing sensitive information
- ✅ Environment variables for sensitive data

## 📞 Support

If you have any questions or need help:

- 📧 Create an issue in this repository
- 💬 Check existing documentation
- 🚀 Feel free to contribute improvements

## 📜 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Built with modern web technologies
- Following industry best practices
- Designed for scalability and maintainability
- Responsive design for all devices

---

**Happy Expense Tracking! 💰**
