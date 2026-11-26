# Support Ticket Management System

A full-stack web application designed to manage customer support tickets with role-based authentication, ticket tracking, comments, and admin management.

## Project Overview

The Support Ticket Management System allows users to create and manage support tickets while administrators can monitor all tickets, update ticket status, manage priorities, and track activities.

## Technologies Used

### Frontend

- React.js
- Vite
- HTML
- CSS
- Axios
- React Router DOM

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Main Features

### User Features

- User Registration and Login
- JWT-based Authentication
- Create Support Tickets
- View Own Tickets
- Edit and Delete Open Tickets
- Track Ticket Status
- Add Comments
- View Ticket Activity History

### Admin Features

- Admin Login
- View All Support Tickets
- Filter Tickets by Status
- Filter Tickets by Priority
- Update Ticket Status
- Update Ticket Priority
- View Ticket Details
- View User Information

## Ticket Status

- Open
- In Progress
- Resolved
- Closed

## Ticket Priority

- Low
- Medium
- High
- Urgent

## Project Structure

```text
support-ticket-system/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── server.js
│   └── seedAdmin.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_EMAIL=your_admin_email
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Backend URL:

```text
http://localhost:5000
```

## API Endpoints

| Method | Endpoint                  | Description          |
| ------ | ------------------------- | -------------------- |
| POST   | /api/auth/register        | Register User        |
| POST   | /api/auth/login           | User Login           |
| POST   | /api/tickets              | Create Ticket        |
| GET    | /api/tickets              | Get Tickets          |
| GET    | /api/tickets/:id          | Get Ticket Details   |
| PUT    | /api/tickets/:id          | Update Ticket        |
| DELETE | /api/tickets/:id          | Delete Ticket        |
| PUT    | /api/tickets/admin/:id    | Admin Update Ticket  |
| POST   | /api/comments/:ticketId   | Add Comment          |
| GET    | /api/comments/:ticketId   | Get Comments         |
| GET    | /api/activities/:ticketId | Get Activity History |

## Authentication and Authorization

- JWT is used for authentication.
- Passwords are encrypted using bcryptjs.
- Role-based access control is implemented for Users and Admins.
- Protected routes prevent unauthorized access.

## Database

MongoDB is used as the database.

Main collections:

- Users
- Tickets
- Comments
- Activities

## Future Improvements

- Email Notifications
- Dashboard Analytics
- Search and Pagination
- Automated Testing
- Cloud Deployment

## Author

Developed as a Full Stack Development Project.
