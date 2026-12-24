# Task and Team Management System

A full-stack Task and Team Management System built using the MERN stack. The application allows administrators to manage projects, create and assign tasks, and monitor team progress. Team members can view their assigned work and update task statuses.

## Live Demo

- **App:** https://task-management-system-eta-flax.vercel.app

The backend runs on a free plan and sleeps when it is not used, so the first request can take about a minute.

## Features

### Authentication and Authorization
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected API routes.
- Role-based access control:
  - Admin
  - Team Member

### Dashboard
- Total projects.
- Total tasks.
- Pending tasks.
- In-progress tasks.
- Completed tasks.
- Tasks assigned to the logged-in user.

### Project Management
- Create, view, update and delete projects.
- Assign team members to projects.
- Manage project descriptions and dates.
- Track project status.

### Task Management
- Create tasks within projects (Admin only).
- Assign tasks to team members.
- Update task details and status based on permissions.
- Set task priority and due dates.
- View assigned tasks.

### Search, Filtering and Pagination
- Search tasks by title.
- Filter by task status.
- Filter by priority.
- Filter by assigned user.
- Backend pagination with configurable page size.

## Technology Stack

### Frontend
- React.js
- Vite
- React Router
- Tailwind CSS
- Lucide React
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Express Validator

## Project Structure

```text
TaskManagementSimple/
│
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── generalController.js
│   │   ├── projectController.js
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   └── error.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Project.js
│   │   └── Task.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   ├── general.js
│   │   ├── projects.js
│   │   └── tasks.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── constants.jsx
│   │   └── style.css
│   │
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following:
- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/iAbhishekGuleria/TaskManagementSystem.git
cd TaskManagementSystem
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

Start the backend development server:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

### 4. Production Build

To build the frontend:

```bash
cd frontend
npm run build
```

## API Endpoints

All API endpoints use the base URL:

`http://localhost:5000/api`

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Register a user | Public |
| POST | `/auth/login` | Login | Public |
| GET | `/auth/me` | Get logged-in user | Authenticated |

### Projects

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/projects` | Get accessible projects | Authenticated |
| POST | `/projects` | Create project | Admin |
| PUT | `/projects/:id` | Update project | Admin |
| DELETE | `/projects/:id` | Delete project | Admin |

### Tasks

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/tasks` | Get accessible tasks | Authenticated |
| POST | `/tasks` | Create task | Admin |
| PUT | `/tasks/:id` | Update task | Permission-based |
| DELETE | `/tasks/:id` | Delete task | Admin |

### General

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/users` | Get users | Admin |
| GET | `/dashboard` | Get dashboard statistics | Authenticated |

### Task Filtering and Pagination

The tasks endpoint supports query parameters:

```text
GET /api/tasks?search=login&status=Pending&priority=High&page=1&limit=10
```

Supported parameters:
- `search`: Search by task title.
- `status`: Filter by task status.
- `priority`: Filter by task priority.
- `assignedTo`: Filter by assigned user.
- `page`: Page number.
- `limit`: Number of tasks per page.

## Database Schema

The application uses MongoDB with Mongoose.

### User
- name
- email
- password
- role
- timestamps

### Project
- name
- description
- startDate
- dueDate
- status
- members (references to User)
- timestamps

### Task
- title
- description
- project (reference to Project)
- assignedTo (reference to User)
- priority
- status
- dueDate
- timestamps

## User Roles

### Admin
- Manage projects.
- Add and manage project members.
- Create and assign tasks.
- Update and delete tasks.
- View dashboard statistics.

### Team Member
- View authorized projects and assigned tasks.
- Update permitted task details and status.
- View personal task information.

## Environment Variables

Never commit actual environment files or credentials.

Use the provided `.env.example` files as templates and create your own local `.env` files.

## Future Improvements

- Task activity logs.
- Task comments.
- Assignment notifications.
- Dashboard charts.
- Docker support.

## Author

**Abhishek Guleria**

Full Stack Developer | MERN Stack

GitHub: https://github.com/iAbhishekGuleria