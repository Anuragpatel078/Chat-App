# Chat-App

A full-stack real-time chat application with authentication, profile management, image uploads, online presence, and direct messaging.

## Project structure

- `client/` - React 19 and Vite frontend
- `server/` - Express, MongoDB, Socket.IO, and Cloudinary backend

## Features

- Account signup and login
- JWT-protected API routes
- Real-time messaging and online-user status
- Profile name, bio, and image updates
- Message image uploads
- Responsive sidebar, chat, and media views

## Prerequisites

- Node.js 18 or newer
- MongoDB database
- Cloudinary account
- Two terminal windows

## Local setup

### 1. Configure the backend

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://your-user:your-password@your-cluster.mongodb.net/chat-app
JWT_SECRET=replace-with-a-long-random-secret
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

Install and start the server:

```bash
cd server
npm install
npm start
```

The backend health endpoint is available at `http://localhost:5000/api/status`.

### 2. Configure the frontend

Create `client/.env`:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Install and start the client:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Scripts

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

### Backend

```bash
npm start
npm run dev
```

## API overview

Authentication:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/check`
- `PUT /api/auth/update-profile`

Messaging:

- `GET /api/messages/users`
- `GET /api/messages/:id`
- `PUT /api/messages/mark/:id`
- `POST /api/messages/send/:id`

## Deployment

The repository includes Vercel configuration files in both `client/` and `server/`. Configure the same environment variables in your Vercel project settings:

- `MONGODB_URI`
- `JWT_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `VITE_BACKEND_URL` for the frontend build
