# TaskFlow

A Fullstack Task Management Application built with React, Node.js/Express, and PostgreSQL.

---

## 📌 Features

- **Add Task**: Create tasks with a title and optional description.
- **Toggle Status**: Mark tasks as Complete or Incomplete.
- **Edit Task**: Update task title and description.
- **Delete Task**: Remove tasks with a confirmation dialog.
- **Search**: Search tasks in real-time by title or description.
- **Filter**: Filter by *All Tasks*, *Incomplete*, and *Completed* (works together with search).

---

## 🛠️ Tech Stack & Dependencies

### Frontend
- **React 18** (Vite + TypeScript)
- **Lucide React** (Icons)
- **Axios** (API requests)
- **Vanilla CSS** (Custom responsive design system)

### Backend
- **Node.js & Express** (TypeScript)
- **PostgreSQL** (Database)
- **Prisma ORM** (Database modeling & migrations)
- **Zod** (Request validation)
- **CORS & Dotenv**

---

## 📋 Prerequisites

Ensure you have the following installed on your system:
- **Node.js** (v18 or higher)
- **PostgreSQL** (v14 or higher)

---

## ⚙️ Setup Instructions

### 1. Install Dependencies

Install all dependencies for root, backend, and frontend with a single command:

```bash
npm run install:all
```

*(Alternatively, run `npm install` inside both the `backend/` and `frontend/` folders.)*

### 2. Configure Environment Variables

Create or update `backend/.env`:

```env
PORT=5000
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/taskflow_db?schema=public"
CLIENT_URL="http://localhost:5173"
```
> *Update username, password, host, and port to match your local PostgreSQL configuration.*

### 3. Setup the Database

Make sure PostgreSQL is running, then create the database schema:

```bash
cd backend
npx prisma db push
```

---

## 🚀 How to Run the Application

### Option 1: Run Concurrently (Recommended)

From the project root:

```bash
npm run dev
```

- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)

---

### Option 2: Run Separately

**1. Start Backend:**
```bash
cd backend
npm run dev
```

**2. Start Frontend (in a new terminal):**
```bash
cd frontend
npm run dev
```

---

## 📡 API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Get all tasks (supports `?search=...` & `?status=all\|completed\|incomplete`) |
| `GET` | `/api/tasks/:id` | Get single task by ID |
| `POST` | `/api/tasks` | Create a new task (`{ title, description }`) |
| `PUT` | `/api/tasks/:id` | Update task details (`{ title, description }`) |
| `PATCH` | `/api/tasks/:id/toggle` | Toggle task completion status |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID |
| `GET` | `/api/health` | Health check endpoint |
