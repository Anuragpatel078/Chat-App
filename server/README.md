# Chat-App Backend

Express, MongoDB, Socket.IO, JWT, and Cloudinary backend for the Chat-App.

## Setup

Create `.env` in this directory:

```env
PORT=5000
MONGODB_URI=mongodb+srv://your-user:your-password@your-cluster.mongodb.net/chat-app
JWT_SECRET=replace-with-a-long-random-secret
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

Install dependencies and start the server:

```bash
npm install
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

## Health check

`http://localhost:5000/api/status`

## Environment variables

| Variable | Purpose |
| --- | --- |
| `PORT` | HTTP server port; defaults to `5000` |
| `MONGODB_URI` | MongoDB or MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

## API routes

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/check`
- `PUT /api/auth/update-profile`
- `GET /api/messages/users`
- `GET /api/messages/:id`
- `PUT /api/messages/mark/:id`
- `POST /api/messages/send/:id`
