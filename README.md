# PopX App

A full-stack React + Node.js app for the PopX platform with 4 screens:
1. **Welcome** – Landing page with Create Account / Login buttons
2. **Login** – Sign in with email & password
3. **Register** – Create a PopX account (Full Name, Phone, Email, Password, Company, Agency toggle)
4. **Account Settings** – Protected profile page

---

## Project Structure

```
popx-app/
├── frontend/          # React app (CRA)
│   └── src/
│       ├── pages/
│       │   ├── WelcomePage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx
│       │   └── AccountPage.jsx
│       ├── components/
│       │   └── ProtectedRoute.jsx
│       ├── AuthContext.js
│       ├── api.js
│       ├── App.js
│       └── index.css
└── backend/           # Express API
    └── src/
        └── index.js
```

---

## Getting Started

### Backend

```bash
cd backend
npm install
# Optional: create .env from .env.example and set JWT_SECRET
node src/index.js
# Runs on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

---

## API Endpoints

| Method | Endpoint        | Description              | Auth |
|--------|-----------------|--------------------------|------|
| POST   | /api/register   | Create a new account     | No   |
| POST   | /api/login      | Login and get JWT        | No   |
| GET    | /api/profile    | Get logged-in user data  | Yes  |
| GET    | /api/health     | Health check             | No   |

### Register Request Body
```json
{
  "fullName": "Marry Doe",
  "phoneNumber": "+91 98765 43210",
  "email": "marry@example.com",
  "password": "securepass",
  "companyName": "Acme Inc",
  "isAgency": true
}
```

### Login Request Body
```json
{
  "email": "marry@example.com",
  "password": "securepass"
}
```

---

## Environment Variables

**Backend** (`.env`):
```
PORT=5000
JWT_SECRET=your_secret_key
```

**Frontend** (`.env`):
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Notes
- The backend uses an **in-memory store**. For production, swap it with MongoDB or PostgreSQL.
- JWT tokens expire in 7 days.
