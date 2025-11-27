# Patreon Clone

A full-stack web application that replicates the core functionality of Patreon, allowing creators to manage subscriptions and receive payments from their supporters.

## Project Overview

This project consists of two main components:
- **Backend**: FastAPI-based REST API with authentication and payment processing
- **Frontend**: React application with subscription and creator management

## Tech Stack

### Backend
- **Framework**: FastAPI (Python)
- **Database**: SQLite (configurable)
- **Authentication**: JWT-based bearer token authentication
- **Payment Processing**: Integrated payment gateway

### Frontend
- **Library**: React
- **Styling**: CSS
- **HTTP Client**: Axios/Fetch API
- **State Management**: React Context API

## Prerequisites

Before running this project, make sure you have the following installed:
- **Python 3.8+** (for backend)
- **Node.js 14+** (for frontend)
- **npm** (comes with Node.js)
- **Git**

## Project Structure

```
patreon-clone/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                 # FastAPI application entry point
│   │   ├── database.py             # Database configuration
│   │   ├── models.py               # Database models
│   │   ├── schemas.py              # Pydantic schemas
│   │   ├── auth/                   # Authentication modules
│   │   │   ├── auth_bearer.py
│   │   │   └── auth_handler.py
│   │   └── routers/                # API routes
│   │       ├── auth.py             # Authentication endpoints
│   │       ├── creators.py         # Creator management
│   │       ├── payments.py         # Payment handling
│   │       └── subscriptions.py    # Subscription management
│   ├── requirements.txt            # Python dependencies
│   ├── .env                        # Environment variables (local)
│   └── .env.example                # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── App.js                  # Main React component
│   │   ├── index.js                # React DOM rendering
│   │   ├── components/             # Reusable components
│   │   │   ├── CreatorCard.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── auth/               # Auth-related components
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   ├── RegisterForm.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   └── subscription/       # Subscription components
│   │   │       └── PaymentForm.jsx
│   │   ├── pages/                  # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── CreatorsPage.jsx
│   │   │   ├── SubscriptionPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── RegisterPage.jsx
│   │   ├── contexts/               # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── services/               # API services
│   │   │   └── apiService.js
│   │   ├── styles/                 # CSS styles
│   │   │   └── main.css
│   │   └── hooks/                  # Custom React hooks
│   ├── public/
│   │   └── index.html              # HTML template
│   ├── package.json                # Node.js dependencies
│   ├── package-lock.json
│   ├── .env                        # Environment variables (local)
│   └── .env.example                # Environment variables template
├── .gitignore                      # Git ignore rules
└── README.md                       # This file
```

## Getting Started

### Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Create a virtual environment** (recommended):
   ```bash
   # On Windows
   python -m venv venv
   .\venv\Scripts\activate

   # On macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**:
   - Copy `.env.example` to `.env`
   - Update the variables in `.env` with your configuration:
     ```env
     DATABASE_URL=sqlite:///./database.db
     SECRET_KEY=your-secret-key-here
     ALGORITHM=HS256
     ACCESS_TOKEN_EXPIRE_MINUTES=30
     ```

5. **Run the backend server**:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```
   
   The API will be available at `http://localhost:8000`
   - Swagger UI documentation: `http://localhost:8000/docs`
   - ReDoc documentation: `http://localhost:8000/redoc`

### Frontend Setup

1. **Navigate to the frontend directory** (from the project root):
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   - Copy `.env.example` to `.env`
   - Update the variables in `.env`:
     ```env
     REACT_APP_API_URL=http://localhost:8000
     ```

4. **Start the development server**:
   ```bash
   npm start
   ```
   
   The application will open at `http://localhost:3000`

## Running the Full Application

To run both backend and frontend simultaneously:

1. **Terminal 1 - Backend**:
   ```bash
   cd backend
   .\venv\Scripts\activate  # Windows
   uvicorn app.main:app --reload
   ```

2. **Terminal 2 - Frontend**:
   ```bash
   cd frontend
   npm start
   ```

## Available Scripts

### Backend
- `uvicorn app.main:app --reload` - Start development server with auto-reload
- `uvicorn app.main:app` - Start production server

### Frontend
- `npm start` - Run the development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from create-react-app (one-way operation)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `POST /api/auth/logout` - Logout user

### Creators
- `GET /api/creators` - List all creators
- `GET /api/creators/{id}` - Get creator details
- `POST /api/creators` - Create new creator profile
- `PUT /api/creators/{id}` - Update creator profile

### Subscriptions
- `GET /api/subscriptions` - List user subscriptions
- `POST /api/subscriptions` - Subscribe to creator
- `DELETE /api/subscriptions/{id}` - Cancel subscription

### Payments
- `POST /api/payments` - Process payment
- `GET /api/payments/history` - Get payment history

## Environment Variables

### Backend (.env)
```
DATABASE_URL=sqlite:///./database.db
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000
```

## Features

- ✅ User authentication (registration & login)
- ✅ Creator profiles
- ✅ Subscription management
- ✅ Payment processing
- ✅ Protected routes
- ✅ JWT-based security

## Development Notes

- The backend uses SQLite by default. For production, consider using PostgreSQL or MySQL
- Ensure both backend and frontend are running for the full application to work
- The frontend proxies API requests to `http://localhost:8000`
- Check browser console and server logs for debugging

## Troubleshooting

**Backend won't start**:
- Ensure Python 3.8+ is installed
- Verify all dependencies are installed: `pip install -r requirements.txt`
- Check if port 8000 is available

**Frontend won't start**:
- Ensure Node.js 14+ is installed
- Delete `node_modules` and `package-lock.json`, then run `npm install` again
- Check if port 3000 is available

**API Connection errors**:
- Verify backend is running on `http://localhost:8000`
- Check CORS settings in backend configuration
- Ensure `REACT_APP_API_URL` in frontend `.env` is correct

## Future Enhancements

- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email notifications
- [ ] Advanced creator analytics
- [ ] Social features (comments, likes)
- [ ] Mobile app (React Native)
- [ ] Admin dashboard

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions, please create an issue or pull request on GitHub.

---

**Last Updated**: November 2025
