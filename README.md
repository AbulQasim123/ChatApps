# ChatApps - MERN Stack

## Local Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- Git

---

## Backend Setup

### 1. Clone the Repository
```bash
git clone https://github.com/AbulQasim123/ChatApps.git
cd ChatApps/backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chatapps
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### 4. Start MongoDB
```bash
mongod
```

### 5. Run Backend Server
```bash
npm start
```

The backend will run on `http://localhost:5000`

---

## Frontend Setup

### 1. Navigate to Frontend Directory
```bash
cd ../frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the frontend directory:
```
REACT_APP_API_URL=http://localhost:5000
```

### 4. Start React Application
```bash
npm start
```

The frontend will run on `http://localhost:3000`

---

## Tech Stack

- **Frontend**: React, Redux, Axios, Socket.io-client
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Database**: MongoDB
- **Real-time Communication**: Socket.io

---

## Development

To run both frontend and backend concurrently, use separate terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm start
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

---

## Troubleshooting

- **MongoDB Connection Error**: Ensure MongoDB is running (`mongod`)
- **Port Already in Use**: Change PORT in `.env` or kill the process using the port
- **npm install Issues**: Delete `node_modules` and `package-lock.json`, then run `npm install` again
