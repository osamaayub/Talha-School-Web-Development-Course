# Tasks API

A CRUD API built with Node.js, Express and TypeScript. Tasks are kept in an array in memory, so there is no database to set up, and the data resets whenever the server restarts.

## Run it

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:3000/api/tasks`. `npm run dev` restarts the server when you save a file; `npm start` runs it without that. Set the `PORT` environment variable to use another port.

You need Node.js 22.18 or newer, which runs `.ts` files directly, so there is no build step. Node ignores the types, so check them with:

```bash
npm run typecheck
```

## Folder structure

```
backend/
├── server.ts                  # Starts the app and connects everything
├── routes/
│   └── taskRoutes.ts          # Which URL and method runs which function
├── middleware/
│   ├── taskMiddleware.ts      # Finds the task and checks the input
│   └── errorMiddleware.ts     # Handles unknown URLs and errors
├── controllers/
│   └── taskController.ts      # Create, read, update and delete logic
├── data/
│   └── tasks.ts               # The in-memory array and functions to change it
└── types/
    ├── task.ts                # The shape of a task and of the input
    └── express.d.ts           # Adds req.task to the Express request type
```

A request goes through them in this order: `server.ts` → `routes` → `middleware` → `controllers` → `data`. To use a real database later, start with `data/tasks.ts`; its functions would become asynchronous, so the code that calls them would need `await`.

## Endpoints

| Action | Method | URL | Body | Success |
| --- | --- | --- | --- | --- |
| Create | POST | `/api/tasks` | `{ "title": "Buy milk" }` | 201 |
| Read all | GET | `/api/tasks` | | 200 |
| Read one | GET | `/api/tasks/1` | | 200 |
| Update | PATCH | `/api/tasks/1` | `{ "done": true }` | 200 |
| Delete | DELETE | `/api/tasks/1` | | 204 |

A task looks like `{ "id": 1, "title": "Learn Express", "done": false }`.

Errors return `{ "error": "..." }` with status 400 for invalid input or 404 when the task does not exist.

## Deploy it to Render

1. Sign in to [Render](https://dashboard.render.com) with GitHub and choose **New → Blueprint**.
2. Select this repository. Render reads [`render.yaml`](../render.yaml) and lists the services it will create.
3. Choose **Deploy Blueprint**. This also creates the Books API and the Expense Tracker API, which need a [MongoDB address](../expense-tracker-api/README.md#deploy-it-to-render).

The API is then at your service's address followed by `/api/tasks`. Anyone with the address can change the tasks, so use it for practice only. On the free plan, a service sleeps after 15 minutes without requests. The next request takes about a minute while it wakes up. The tasks reset each time.

## Try it

With the server running, paste this into a second terminal (PowerShell):

```powershell
$url = "http://localhost:3000/api/tasks"
Invoke-RestMethod $url -Method Post -ContentType "application/json" -Body '{"title":"Buy milk"}'
Invoke-RestMethod "$url/3" -Method Patch -ContentType "application/json" -Body '{"done":true}'
Invoke-RestMethod "$url/3" -Method Delete
Invoke-RestMethod $url
```
