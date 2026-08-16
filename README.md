# Smart To-Do Manager

Project 2 of the PiLotHub Internship Roadmap — Beginner | 4 Days

A task manager built with React + Tailwind. Tasks are added, edited inline,
marked complete, filtered, and deleted with confirmation. Data is persisted
in the browser via `localStorage`, and all reads/writes go through a small
`api.js` module that mimics a real REST layer — so swapping in an actual
backend later (Project 3) only means changing that one file.

## Features

- Add a task
- Edit a task inline
- Delete a task (with confirmation)
- Mark a task complete / active
- Filter: All / Active / Done
- Live task counter
- Data persists on refresh (`localStorage`)
- Optional due dates, with an "overdue" badge for past-due active tasks
- Drag-and-drop reordering (grab the ⠿ handle on the left of each task)

## Tech Stack

React 18 · Vite · Tailwind CSS

## Setup

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Folder Structure

```
smart-todo-manager/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx          # App entry point
    ├── App.jsx           # Top-level state + layout
    ├── index.css         # Tailwind directives + base styles
    ├── api.js            # Fake REST layer over localStorage
    └── components/
        ├── Header.jsx     # Title + live counters
        ├── TaskForm.jsx   # Add-task input
        ├── FilterTabs.jsx # All / Active / Done tabs
        ├── TaskList.jsx   # Renders filtered tasks
        └── TaskItem.jsx   # Single row: complete, edit, delete
```

## "API" Docs (`src/api.js`)

Mimics a REST client so the data layer is swappable later.

| Function | Behaves like | Description |
|---|---|---|
| `getTodos()` | `GET /api/todos` | Returns all tasks from storage |
| `addTodo(text, dueDate?)` | `POST /api/todos` | Creates a task (with optional due date), returns it |
| `updateTodo(id, updates)` | `PUT /api/todos/:id` | Patches a task (text, `completed`, and/or `dueDate`) |
| `deleteTodo(id)` | `DELETE /api/todos/:id` | Removes a task |
| `reorderTodos(orderedIds)` | `PUT /api/todos/reorder` | Persists a new task order after drag-and-drop |

All functions are `async` and return Promises, even though the current
implementation is synchronous under the hood — this is intentional, so the
components never have to change when `api.js` starts making real network
calls instead of reading `localStorage`.

## Skills Practiced

`useState`, `useEffect`, props / component communication, conditional
rendering, controlled forms, Tailwind responsive layout, `localStorage` +
`JSON.stringify` / `JSON.parse`.

## Deployment

Deploy the `dist/` output (after `npm run build`) to Vercel. No environment
variables or backend are required for this project.
