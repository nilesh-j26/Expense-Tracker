Expense Tracker - Separated Frontend & Backend
=============================================

Structure
- frontend/    (existing React app)
- backend/     (Express + Mongoose API)

Quick start (local with MongoDB Atlas serverless or standard):
1. Backend:
   - cd backend
   - copy .env.example to .env and set MONGO_URI to your Atlas serverless connection string or local MongoDB.
   - npm install
   - npm run dev

2. Frontend:
   - cd frontend
   - ensure .env.local has REACT_APP_API_URL=http://localhost:5000/api (it is included)
   - npm install
   - npm start

Notes about serverless:
- MongoDB Atlas offers serverless instances. Obtain the connection string from Atlas UI and paste it in backend/.env as MONGO_URI.
- If you want to use a local MongoDB (Compass), use a URI like mongodb://127.0.0.1:27017/expenseTrackerDB

Files created/changed:
- backend/server.js
- backend/routes/expenses.js
- backend/models/Expense.js
- backend/package.json
- backend/.env.example
- frontend/.env.local
- frontend/src/api.js (added helper if src exists)
