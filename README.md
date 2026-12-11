# MERN Task Manager

A full-stack to-do app where you can add, view, complete and delete tasks. Built to learn how React, Express, Node.js and MongoDB work together.

## Features

- Add a task (button or Enter key)
- Mark a task done or not done
- Delete a task
- Tasks are saved in MongoDB, so they stay after a refresh
- Task counter, empty state and error messages

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React (Vite), Axios, CSS |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |

## API endpoints

| Method | Endpoint | What it does |
| --- | --- | --- |
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Toggle done / not done |
| DELETE | `/tasks/:id` | Delete a task |

## Project structure

```
todo-app/
├── client/   React frontend
└── server/   Express API and MongoDB connection
```

## Run it locally

You need Node.js and a free MongoDB Atlas cluster.

```bash
git clone https://github.com/yashrajm50-cmyk/mern-task-manager.git
cd mern-task-manager
```

**Backend**

```bash
cd server
npm install
```

Create a `.env` file in `server` (see `.env.example`):

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

```bash
node server.js
```

**Frontend** (in a second terminal)

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## What I learned

- How a React frontend talks to an Express REST API with Axios
- Defining schemas and models with Mongoose
- Using environment variables and `.gitignore` to keep secrets out of GitHub
- Debugging real errors: CORS, DNS, connection strings and stale servers

## Future improvements

- User login with JWT
- Edit task titles
- Due dates, search and filters
- Deployment