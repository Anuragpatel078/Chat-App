# Chat-App Frontend

React and Vite frontend for the Chat-App.

## Setup

Create `.env` in this directory:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Scripts

```bash
npm run dev      # Start Vite development server
npm run build    # Create a production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build
```

## Production build

Set `VITE_BACKEND_URL` to the deployed backend URL before building:

```bash
npm run build
```

The build output is written to `dist/`.
