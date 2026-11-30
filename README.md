# Task Tracker

A full-stack task tracker built with React, Vite, Express, and SQLite. It supports creating tasks, setting priorities and due dates, marking tasks as complete, editing titles, deleting tasks, and filtering tasks.

## Features

- Add tasks with a low, medium, or high priority
- Add optional due dates
- Mark tasks as active or done
- Edit task titles
- Delete tasks
- Filter by All, Active, or Done
- Persist tasks in a local SQLite database

## Technology Stack

- **Frontend:** React 18 and Vite
- **Backend:** Node.js and Express
- **Database:** SQLite through `sql.js`
- **Development:** npm workspaces and concurrently

## Project Structure

```text
client/
  src/App.jsx       React task interface and API calls
  src/main.jsx      React application entry point
  vite.config.js    Vite configuration and API proxy
server/
  server.js         Express API routes
  db.js             SQLite database setup and helpers
  data/tasks.db     Persisted task database
ASSESSMENT.md       Week 1 assessment brief
NOTES.md            Project exploration notes
package.json        Monorepo scripts and workspace setup
```

## Prerequisites

- Node.js 18 or newer
- npm 7 or newer

Check the installed versions:

```bash
node --version
npm --version
```

## Installation

Clone the repository and install all workspace dependencies:

```bash
git clone <your-repository-url>
cd Temmy-blip-task-tracker
npm install
```

## Running the Application

Start both the frontend and backend with one command:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:4000

Vite proxies `/api` requests to the Express server, so use the frontend URL while developing.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/tasks` | Get all tasks |
| `POST` | `/api/tasks` | Create a task |
| `PUT` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |

Example create-task request:

```json
POST /api/tasks

{
  "title": "Complete the project README",
  "priority": "high",
  "due_date": "2026-11-30"
}
```

## Database

The server uses `sql.js` and stores its database in `server/data/tasks.db`. Changes are written to the database file after create, update, and delete operations.

If `tasks.db` does not exist, the app creates it with the `tasks` table and a small set of starter tasks.

## Build the Frontend

Create a production build:

```bash
npm run build -w client
```

The build output is generated in `client/dist`.

## Week 1 Assessment

This repository includes the starter app exploration assessment in [ASSESSMENT.md](ASSESSMENT.md). The completed exploration notes are available in [NOTES.md](NOTES.md).

## Week 2 Redesign

The week-2 branch restyles the app (layout, colours, fonts and spacing, summary cards, icon actions). See [REDESIGN.md](REDESIGN.md) for what changed, the AI prompts used and how the code was checked.