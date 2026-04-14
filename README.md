# TaskFlow - Frontend Assignment

## 1. Overview
TaskFlow is a task management web application where users can:
- Login/Register
- Create projects
- Add and manage tasks
- Filter tasks by status

This project is built using React and a mock API.

---

## 2. Tech Stack
- React (Vite)
- Tailwind CSS
- Axios
- React Router
- json-server (Mock API)

---

## 3. Architecture Decisions
- Used Context API for authentication state
- Used localStorage for token persistence
- Used json-server to simulate backend APIs
- Separated components into pages and reusable UI components

---

## 4. Running Locally

```bash
git clone <your-repo-link>
cd taskflow-frontend

npm install
npx json-server --watch db.json --port 4000
npm run dev