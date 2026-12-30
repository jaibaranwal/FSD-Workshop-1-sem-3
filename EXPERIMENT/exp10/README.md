# Experiment 10 — Express + MongoDB Project

A clean, modular Express and MongoDB REST API structured for GitHub with environment configuration, `.gitignore`, and proper separation of concerns.

## Folder Structure

```text
exp10/
├── config/
│   └── db.js              # MongoDB connection helper
├── models/
│   └── Student.js         # Mongoose Student schema/model
├── routes/
│   └── studentRoutes.js   # CRUD routes for /api/students
├── .env.example           # Sample environment variables
├── .gitignore             # Ignored files for Git
├── package.json
├── README.md
└── server.js              # Application entry point
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and update `MONGO_URI` if needed.
3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

| Method | Endpoint            | Description              |
| ------ | ------------------- | ------------------------ |
| GET    | `/api/health`       | Health check             |
| GET    | `/api/students`     | Retrieve all students    |
| GET    | `/api/students/:id` | Retrieve student by ID   |
| POST   | `/api/students`     | Add a new student        |
| PUT    | `/api/students/:id` | Update a student by ID   |
| DELETE | `/api/students/:id` | Delete a student by ID   |
