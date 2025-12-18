# Genor Notes App

A full-stack notes application with React (Frontend) and Node.js/Express (Backend).

## Prerequisites

- Node.js
- PostgreSQL

## Setup

### 1. Database
Ensure you have a PostgreSQL database named `genor`.
Update `server/.env` if your credentials differ from `postgres:postgres`.

```bash
# Create database (if you have psql installed)
createdb genor
```

### 2. Backend (Server)

```bash
cd server
npm install
npm run dev
```
Server runs on `http://localhost:3000`.

### 3. Frontend (Client)

```bash
cd client
npm install
npm run dev
```
Client runs on `http://localhost:5173`.

## Architecture

- **Client**: React + Vite + TypeScript
- **Server**: Express + TypeScript
- **Database**: PostgreSQL