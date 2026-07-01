# EmpMind Frontend

React frontend for the Employee Mind Search Engine.

## Run locally

```bash
npm install
npm run dev
```

The frontend uses `http://localhost:5000/api` by default. To use another backend, copy `.env.example` to `.env` and change:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Commands

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run lint` — run static checks
- `npm run preview` — preview the production build
