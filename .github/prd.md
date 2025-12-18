# Product Requirements Document (PRD)

## Project Overview
Build a mini Notes application that demonstrates a full-stack integration between a React frontend and a Node.js backend. The goal is to show clean architecture, reliable integration, and clear reasoning in code structure.

## Core Features

### 1. Note Management
- **View Notes**: Users must be able to see a list of all existing notes.
- **Create Note**: Users must be able to add a new note via a form.

### 2. User Interface (Frontend)
- **List View**: Display the notes fetched from the backend.
- **Input Form**: A text input and submit button to create notes.
- **Feedback States**:
  - **Loading**: Visual indication when data is being fetched or submitted.
  - **Error**: Visual indication if an API request fails.

### 3. Data Storage (Backend)
- **Persistence**: Notes must be stored in a PostgreSQL database.
- **API**: Expose RESTful endpoints to interact with the data.

## Non-Functional Requirements
- **Clean Module Boundaries**: Clear separation between frontend and backend logic.
- **Simplicity**: Avoid over-engineering; focus on quality and clarity.
- **Type Safety**: Use TypeScript for both frontend and backend.

## Evaluation Criteria
- End-to-end architecture.
- Frontend code quality (React best practices).
- Backend code quality (API structure).
- Integration reliability.
- Clarity of reasoning during the walkthrough.

