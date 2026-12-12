# Taskify AI

A simple task manager built with Next.js and React. There's also an optional AI chat assistant for managing tasks.

Live: https://aitaskify.netlify.app

## Features

- Add, edit, delete tasks
- Mark tasks complete / active
- Filter: All, Active, Completed
- Due dates (overdue tasks are highlighted)
- Priority: low, medium, high
- Tags, click a tag to filter by it
- Sort by newest, oldest, due date or priority
- Mark all complete / clear completed
- Dark mode
- Tasks are saved in localStorage
- AI assistant (CopilotKit + OpenAI) to add, complete and delete tasks from chat

## Tech

- Next.js (App Router), React 19
- Context API + useReducer for state
- CSS Modules
- framer-motion, lucide-react
- CopilotKit

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add your `OPENAI_API_KEY` in `.env.local` if you want the AI assistant. To turn it off, set `NEXT_PUBLIC_ENABLE_AI=false`.

## Folder structure

```
app/          pages, layout, global styles, api route
components/   UI components (each with its own .module.css)
context/      tasks + theme context, reducer
lib/          helpers (task utils, localStorage)
```
