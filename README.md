<div align="center">

# Full Stack Development Workshop — Semester 3

**Experiments, Practice Work & Mini Project (LIFTO)**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

</div>

---

## 📌 Overview

This repository contains all lab experiments, classwork assignments, and the full-stack mini project **LIFTO** built during **FSD Workshop I (Semester 3)**.

---

## 📂 Repository Structure

```text
FSD-Workshop-1-sem-3/
├── EXPERIMENT/                 # Lab Experiments (1 – 10)
│   ├── exp1/                   # EventEmitter, DOM Simulation & Event Loop
│   ├── exp2/                   # File System CRUD (Sync, Async, Promises)
│   ├── exp3/                   # Basic HTTP Server
│   ├── exp4/                   # GraphQL API (express-graphql)
│   ├── exp5/                   # HTTP CRUD Routes (GET, POST, PUT, DELETE)
│   ├── exp6/                   # Express Server Serving HTML Files via fs
│   ├── exp7/                   # MongoDB Connection (studentDB.students)
│   ├── exp8/                   # MongoDB Driver CRUD Operations
│   ├── exp9/                   # REST API with Express & MongoDB
│   └── exp10/                  # Modular Express + MongoDB Project Structure
├── project/
│   └── LIFTO/                  # Full-Stack Mini Project (Frontend, Backend, Shared)
├── FS_Modules/                 # Early Node.js fs & http practice files
├── Assignmnt/                  # Quiz app & workshop assignments
├── *.html                      # HTML/CSS/JS DOM & event practice pages
├── .gitignore
└── README.md
```

---

## 🧪 Experiments List

| Exp | Aim / Description | Folder | Tech Used |
| :-: | :--- | :--- | :--- |
| **01** | Custom `EventEmitter` (`greet`/`exit`), DOM-like event simulation, and Event Loop (`setTimeout`, `setImmediate`, `process.nextTick`) | [`EXPERIMENT/exp1`](EXPERIMENT/exp1) | Node.js `events` |
| **02** | CRUD operations on files using `fs` module (synchronous, async callbacks, and promises) | [`EXPERIMENT/exp2`](EXPERIMENT/exp2) | Node.js `fs` |
| **03** | Basic HTTP server using `http.createServer()` returning response, headers, and status code | [`EXPERIMENT/exp3`](EXPERIMENT/exp3) | Node.js `http` |
| **04** | Basic GraphQL API with queries & mutations for students | [`EXPERIMENT/exp4`](EXPERIMENT/exp4) | Express, `express-graphql`, GraphQL |
| **05** | HTTP routes handling `GET`, `POST`, `PUT`, and `DELETE` requests | [`EXPERIMENT/exp5`](EXPERIMENT/exp5) | Node.js `http` |
| **06** | Express.js server serving separate HTML pages (`/`, `/about`, `/contact`) using `fs` | [`EXPERIMENT/exp6`](EXPERIMENT/exp6) | Express, `fs`, HTML |
| **07** | Connect MongoDB locally/Atlas and create `studentDB` with `students` collection | [`EXPERIMENT/exp7`](EXPERIMENT/exp7) | Express, Mongoose, MongoDB |
| **08** | Perform `insertMany` (5 students), `find` (`age > 20`), `updateOne` (`$set`), and `deleteOne` on `studentDB.students` | [`EXPERIMENT/exp8`](EXPERIMENT/exp8) | MongoDB Node Driver |
| **09** | REST API (`POST/GET/PUT/DELETE /students`) with Express and MongoDB | [`EXPERIMENT/exp9`](EXPERIMENT/exp9) | Express, Mongoose, MongoDB |
| **10** | Clean, modular Express + MongoDB project structure with `README.md`, `.gitignore`, and `.env.example` | [`EXPERIMENT/exp10`](EXPERIMENT/exp10) | Express, Mongoose, dotenv, CORS |

---

## 🚀 Mini Project — LIFTO

Located at [`project/LIFTO`](project/LIFTO), **LIFTO** is a full-stack asset, warranty, and document lifecycle management platform built for the FSD Workshop mini project.

### Key Modules

- **`frontend/`** — React + TypeScript + Vite + Tailwind CSS PWA with local & cloud repositories, OCR invoice parsing, dashboards, reports, and asset tracking
- **`backend/`** — Express + TypeScript + MongoDB REST API with authentication, Google OAuth, file storage, OCR/LLM/mail/push provider abstractions, and automated tests
- **`shared/`** — Shared schemas, constants, date/money utilities, invoice parser, and health engine
- **`presentation/`** — Project presentation slides (`PPTX` / `PDF`) and app screenshots

---

## ▶️ Quick Start

### Clone the Repository

```bash
git clone https://github.com/jaibaranwal/FSD-Workshop-1-sem-3.git
cd FSD-Workshop-1-sem-3
```

### Run an Experiment

```bash
# Simple Node.js experiments (Exp 1, 2, 3, 5)
node EXPERIMENT/exp1/code1.js
node EXPERIMENT/exp5/exp5.js

# Experiments with dependencies (Exp 4, 6, 7, 8, 9, 10)
cd EXPERIMENT/exp10
npm install
cp .env.example .env   # update MONGO_URI if needed
npm start
```

### Run LIFTO

```bash
cd project/LIFTO
cp .env.example backend/.env   # configure required environment variables
npm install
```

Refer to the documentation inside [`project/LIFTO`](project/LIFTO) for full architecture and setup details.

---

## 👤 Author

**Jai Baranwal**
GitHub: [@jaibaranwal](https://github.com/jaibaranwal)

---

<div align="center">
Made with 💻 during FSD Workshop I — Semester 3
</div>
