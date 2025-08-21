# Student Exam Module

A full-stack web application for managing online exams, built with React (frontend) and Node.js/Express/MongoDB (backend). Supports user registration, authentication, exam creation (admin), taking exams, and viewing results.

---

## Features

- **User Authentication:** Register, login, JWT-based session.
- **Admin Panel:** Create exams, add questions.
- **Exam Management:** List available exams, view instructions, take exams with timer and autosave.
- **Question Types:** Multiple choice (extendable).
- **Exam Attempt:** Save answers, flag questions, submit exam.
- **Results:** View score and detailed breakdown.
- **Profile:** View user info and exam history.

---

## Tech Stack

- **Frontend:** React, Tailwind CSS, Axios, React Router
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, Zod validation

---

## Getting Started

### Prerequisites

- Node.js & npm
- MongoDB

### Installation

1. **Clone the repository:**
   ```
   git clone <repo-url>
   cd exam
   ```

2. **Install dependencies:**
   - Backend:
     ```
     cd server
     npm install
     ```
   - Frontend:
     ```
     cd ../client
     npm install
     ```

3. **Configure environment variables:**
   - Copy `.env.example` to `.env` in `server/` and set your MongoDB URI and JWT secret.


4. **Run the backend:**
   ```
   npm start
   ```

5. **Run the frontend:**
   ```
   cd ../client
   npm start
   ```


---

## Usage

- **Register/Login:** Users can sign up and log in.
- **Admin Login:** Use seeded admin credentials to access exam creation.
- **Create Exam:** Admins can create exams and add questions.
- **Take Exam:** Users can attempt available exams.
- **View Results:** After submission, users see their scores and breakdown.

---

## Folder Structure

```
exam/
  client/    # React frontend
  server/    # Node.js backend
```

---

## API Endpoints (Backend)

- `POST /api/auth/register` — Register user
- `POST /api/auth/login` — Login user
- `GET /api/exams` — List exams
- `POST /api/exams` — Create exam (admin only)
- `POST /api/exams/:id/questions` — Add questions (admin only)
- `POST /api/attempts/start` — Start exam attempt
- `POST /api/attempts/:id/submit` — Submit answers
- `GET /api/results/:id` — Get result

---
