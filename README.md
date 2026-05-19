# PMS React Frontend

Minimal React UI for the Task & Project Management assignment.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`

## Pages

- `/login` — Login
- `/projects` — Projects list (+ create project for admin)
- `/projects/:id` — Project detail with tasks
- `/projects/:id/tasks/new` — Create task (admin)

## Test credentials

| Role  | Email           | Password  |
|-------|-----------------|-----------|
| Admin | admin@pms.test  | password  |
| User  | user@pms.test   | password  |
