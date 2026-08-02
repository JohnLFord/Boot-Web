# MyLife Read Me

MyLife is a Social Media Command Center built as a school project to demonstrate task management,
authentication, TypeScript safety, and React state management patterns.

## Project Objective

Build a secure, typed React application where users can log in, manage tasks, and view communication
activity in a clean multi-page interface.

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- Auth0
- Context API

## Core Features

- Typed task CRUD flow (create, view, edit, delete)
- Task details page with metadata
- Message board with persistence and timestamps
- Protected routes with Auth0 authentication
- Global typed state with Context API
- Read-only "MyLife Flow" dashboard portal

## How To Run

1. Install dependencies:

```bash
npm install
```

2. Configure Auth0 values in `.env.local`:

```bash
VITE_AUTH0_DOMAIN=your-tenant.us.auth0.com
VITE_AUTH0_CLIENT_ID=your_auth0_client_id
```

3. Start development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

## How To Use

1. Log in or register with Auth0.
2. Use **New Task** to manage tasks and open the task form.
3. Use **Messages** to post, edit, and view timestamped messages.
4. Use **Dashboard** to monitor read-only task and message activity.
5. Use **Read Me** for in-app project documentation.
