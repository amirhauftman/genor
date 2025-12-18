# Technical Requirements & Instructions

## Tech Stack

### Frontend
- **Framework**: React
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Plain CSS or CSS Modules (Keep it simple)
- **State Management**: React Native Hooks (`useState`, `useEffect`)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Libraries**: 
  - `pg` (node-postgres) for database connection
  - `cors` for cross-origin resource sharing
  - `dotenv` for environment variables

## Functional Specifications

### Database Schema
**Table**: `notes`
- `id`: Serial/UUID (Primary Key)
- `content`: Text (Required)
- `created_at`: Timestamp (Default to now)

### API Endpoints

#### 1. GET /api/notes
- **Description**: Retrieve all notes from the database.
- **Error Handling**: Return 500 if database connection fails.

#### 2. POST /api/notes
- **Description**: Create a new note.
- **Body**: `{ "content": "string" }`
- **Validation**: Ensure `content` is not empty.
- **Response**: JSON object of the created note (including generated ID).
- **Error Handling**: Return 400 for validation errors, 500 for server errors.

## Development Workflow
1. **Setup**: Initialize separate directories for `client` and `server`.
2. **Database**: Ensure a local PostgreSQL instance is running and accessible.
3. **Environment**: Use `.env` files for database credentials.
4. **Run**: Scripts to run both frontend and backend locally.
