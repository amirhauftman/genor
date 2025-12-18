# Project Structure

This document outlines the file and folder structure of the Genor Notes App.

```text
/genor
├── .github/
│   ├── instruction.md      # Technical requirements
│   ├── prd.md              # Product Requirements Document
│   └── structure.md        # Project structure & architecture (this file)
├── client/                 # Frontend Application (React + Vite)
│   ├── public/             # Static assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── NoteForm.tsx    # Component for creating notes
│   │   │   └── NoteList.tsx    # Component for listing notes
│   │   ├── App.css         # Main application styles
│   │   ├── App.tsx         # Main application component
│   │   ├── main.tsx        # Entry point
│   │   ├── types.ts        # TypeScript interfaces (Note)
│   │   └── vite-env.d.ts
│   ├── .env                # Frontend environment variables
│   ├── index.html          # HTML entry point
│   ├── package.json        # Frontend dependencies
│   ├── tsconfig.json       # TypeScript configuration
│   └── vite.config.ts      # Vite configuration
├── server/                 # Backend Application (Express + Node.js)
│   ├── src/
│   │   ├── db.ts           # Database connection logic
│   │   └── index.ts        # Server entry point & API routes
│   ├── .env                # Backend environment variables (DB credentials)
│   ├── package.json        # Backend dependencies
│   └── tsconfig.json       # TypeScript configuration
├── .gitignore              # Git ignore rules
├── README.md               # Project documentation & setup guide
```

## Key Directories

- **`/client`**: Contains all frontend code. It is a standalone Vite project.
- **`/server`**: Contains all backend code. It is a standalone Node.js/Express project.
- **`.github`**: Contains project documentation and requirements.

## Data Flow

1) User writes a note in the UI → `client/src/components/NoteForm.tsx` calls `onSubmit` → `client/src/App.tsx` sends `POST /api/notes` to the backend.
2) Backend receives the request → `server/src/index.ts` validates input, inserts into Postgres via `server/src/db.ts`, returns the created row.
3) Frontend updates state → `client/src/App.tsx` prepends the new note and re-renders `client/src/components/NoteList.tsx`.
4) On load or refresh → `client/src/App.tsx` calls `GET /api/notes` → `server/src/index.ts` queries Postgres and returns ordered notes → list renders in `NoteList`.

### File-Level Flow Map
- Frontend entry & state: `client/src/App.tsx` (fetch/add, loading/error state, wiring components).
- Form UI → backend call: `client/src/components/NoteForm.tsx` (collects input, invokes submit handler).
- List UI: `client/src/components/NoteList.tsx` (renders notes and timestamps).
- Shared shape: `client/src/types.ts` (Note interface used by components and API calls).
- Backend HTTP surface: `server/src/index.ts` (routes, validation, response codes, ordering).
- Database access: `server/src/db.ts` (connection pool and queries to Postgres `notes` table).

## Diagrams

### Architecture
```mermaid
graph LR
	User[User] -- UI --> Client[React/Vite]
	Client -- HTTP JSON --> Server[Express/TS]
	Server -- SQL --> DB[(PostgreSQL)]
```

### Data Flow
```mermaid
sequenceDiagram
	participant U as User
	participant C as Client (App.tsx)
	participant F as Form (NoteForm.tsx)
	participant S as Server (index.ts)
	participant D as DB (Postgres)

	U->>F: Type note + submit
	F->>C: onSubmit(content)
	C->>S: POST /api/notes (content)
	S->>D: INSERT note
	D-->>S: note row
	S-->>C: 201 created note
	C-->>F: success → clear input
	C-->>C: prepend note → state updated
	C-->>U: Updated list rendered

	U->>C: Load page
	C->>S: GET /api/notes
	S->>D: SELECT notes ORDER BY created_at DESC
	D-->>S: rows
	S-->>C: notes array
	C-->>U: Render list (newest first)
```