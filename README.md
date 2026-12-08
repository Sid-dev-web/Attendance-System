# Employee Attendance Management System

A full-stack web app where employees check in and out each day, working hours are calculated automatically, leave is deducted based on attendance, and HR can monitor everyone from a dashboard.

Built for the Inner Eye Consultancy Services LLP developer assignment.

## Features

- Employee registration and login (JWT authentication)
- Role-based access: Employee and HR
- Attendance check-in and check-out (once per day)
- Automatic working-hours calculation
- Automatic attendance status (Present / Half Day / Absent / Late)
- Automatic leave deduction
- Employee dashboard: leave balance, monthly hours, present/half/absent/late counts, attendance history
- HR dashboard: total employees, checked in today, late today, not checked in, all attendance records with a date filter

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, Axios, plain CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas with Mongoose |
| Security | JWT, bcrypt, express-validator, role-based middleware |

## Project Structure

```
attendance-system/
├── backend/
│   ├── middleware/auth.js
│   ├── models/User.js
│   ├── models/Attendance.js
│   ├── routes/auth.js
│   ├── routes/attendance.js
│   ├── routes/dashboard.js
│   ├── seed.js
│   ├── server.js
│   └── .env.example
├── frontend/
│   └── src/
│       ├── pages/ (Login.jsx, Employee.jsx, HR.jsx)
│       ├── api.js
│       ├── App.jsx
│       └── index.css
└── README.md
```

## Setup Instructions

### Requirements

- Node.js (LTS) and npm
- A free MongoDB Atlas cluster (or any MongoDB connection string)

### 1. Clone the repository

```bash
git clone https://github.com/sid-dev-web/attendance-system.git
cd attendance-system
```

### 2. Backend

```bash
cd backend
npm install
```

Create a file named `.env` inside `backend/` (copy from `.env.example`):

```
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/attendance?retryWrites=true&w=majority
JWT_SECRET=any_long_random_text
PORT=5000
```

Notes:
- Use a database password with letters and numbers only. Special characters such as `@` or `#` must be URL-encoded or they break the connection string.
- In MongoDB Atlas, allow your IP under Network Access.

Load the sample data (database script) and start the server:

```bash
npm run seed
npm run dev
```

The server runs at `http://localhost:5000`.

### 3. Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Sample Login Credentials

Created by `npm run seed`:

| Role | Email | Password |
|---|---|---|
| HR | hr@test.com | 123456 |
| Employee | amit@test.com | 123456 |
| Employee | riya@test.com | 123456 |

New employees can also register from the login page. Registration always creates an employee account, so nobody can make themselves HR.

## Business Rules

| Rule | Value |
|---|---|
| Check-in | Once per day |
| Check-out | Only after check-in, once per day |
| Working hours | Check-out time minus check-in time |
| Late | Check-in after 10:00 AM |
| 8 hours or more | Present, no leave deducted |
| 4 to under 8 hours | Half Day, 0.5 leave deducted |
| Under 4 hours | Absent, 1 leave deducted |
| Starting leave balance | 12 per employee |

Leave is deducted when the employee checks out and the status is calculated.

## Database Design

**User**

| Field | Type | Notes |
|---|---|---|
| name | String | required |
| email | String | required, unique |
| password | String | bcrypt hash |
| role | String | `employee` or `hr` |
| leaveBalance | Number | default 12 |

**Attendance**

| Field | Type | Notes |
|---|---|---|
| user | ObjectId | reference to User |
| date | String | YYYY-MM-DD |
| checkIn / checkOut | Date | |
| workingHours | Number | |
| status | String | Checked In, Present, Half Day, Absent |
| isLate | Boolean | |
| leaveDeducted | Number | |

A unique index on `user + date` guarantees one record per employee per day.

## API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Register an employee |
| POST | /api/auth/login | Public | Login and receive a token |
| POST | /api/attendance/checkin | Logged in | Check in |
| POST | /api/attendance/checkout | Logged in | Check out and calculate hours/status |
| GET | /api/attendance/me | Logged in | Own attendance history |
| GET | /api/attendance/all | HR only | All records (optional `?date=YYYY-MM-DD`) |
| GET | /api/dashboard/employee | Logged in | Employee summary |
| GET | /api/dashboard/hr | HR only | HR summary |

Protected routes need the header `Authorization: Bearer <token>`.

## Security

- Passwords are hashed with bcrypt and never stored in plain text
- JWT authentication with a 1-day expiry
- Role-based access control (HR-only routes return 403 for employees)
- Input validation with express-validator on registration
- Secrets kept in `.env`, which is excluded from Git
- Public registration cannot create HR accounts

## Assumptions and Limitations

- Days with no check-in are not automatically marked absent
- Time calculations use the server's local time
- Leave balance is a single yearly balance and is not reset automatically
- There is no leave-request or approval workflow
- Check-in and check-out are one per day; multiple sessions per day are not supported

## Author

Siddhant Hans Ojha