# Books API with MongoDB

A CRUD API built with Node.js, Express, TypeScript and MongoDB. It follows on from the [Tasks API](../backend/), which keeps its data in an array. Here the data is in a real database, so books are still there after the server restarts.

**Live:** https://talha-school-web-development-course.onrender.com/api/books (the first visit can take about a minute while the free server wakes up)

## Run it

You need Node.js 22.18 or newer and a MongoDB database, either:

- **On your computer:** install [MongoDB Community Server](https://www.mongodb.com/try/download/community) as a service, or
- **Online:** create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) and copy its connection string.

```bash
cd backend-mongodb
npm install
cp .env.example .env
npm run dev
```

The `.env` file holds the settings. The default works with MongoDB on your computer; for Atlas, change `MONGODB_URI`. Git ignores `.env`, because a connection string can contain a password.

The API runs at `http://localhost:3001/api/books`, so it can run at the same time as the Tasks API on port 3000. MongoDB creates the `books-api` database when you add the first book.

`npm run dev` uses [nodemon](https://nodemon.io/), which restarts the server when you save a file. If you change `.env`, type `rs` and press Enter to restart it yourself. `npm start` runs the server without nodemon.

Node runs the `.ts` files directly but ignores the types. Check them with `npm run typecheck`.

## Folder structure

```
backend-mongodb/
├── server.ts                  # Connects to MongoDB, then starts the app
├── .env.example               # Settings to copy into .env
├── nodemon.json               # What nodemon watches and runs
├── config/
│   └── db.ts                  # The MongoDB connection
├── routes/
│   └── bookRoutes.ts          # Which URL and method runs which function
├── controllers/
│   └── bookController.ts      # Create, read, update and delete logic
├── models/
│   └── bookModel.ts           # What a book looks like and its rules
└── middleware/
    └── errorMiddleware.ts     # Turns errors into JSON responses
```

## Endpoints

| Action | Method | URL | Body | Success |
| --- | --- | --- | --- | --- |
| Create | POST | `/api/books` | `{ "title": "Dune", "author": "Frank Herbert", "year": 1965 }` | 201 |
| Read all | GET | `/api/books` | | 200 |
| Read one | GET | `/api/books/:id` | | 200 |
| Update | PATCH | `/api/books/:id` | `{ "read": true }` | 200 |
| Delete | DELETE | `/api/books/:id` | | 204 |

`title` and `author` are required. `year` is optional, and `read` starts as `false`. MongoDB creates each book's `_id`; use it in place of `:id`.

Errors return `{ "error": "..." }` with status 400 for invalid input or an invalid id, and 404 when the book does not exist.

## Try it

With the server running, paste this into a second terminal (PowerShell):

```powershell
$url = "http://localhost:3001/api/books"
$book = Invoke-RestMethod $url -Method Post -ContentType "application/json" -Body '{"title":"Dune","author":"Frank Herbert","year":1965}'
Invoke-RestMethod "$url/$($book._id)" -Method Patch -ContentType "application/json" -Body '{"read":true}'
Invoke-RestMethod $url
Invoke-RestMethod "$url/$($book._id)" -Method Delete
```

## Deploy it to Render

You need a [MongoDB Atlas](https://www.mongodb.com/atlas) cluster that [accepts connections from anywhere](../expense-tracker-api/README.md#deploy-it-to-vercel).

1. Sign in to [Render](https://dashboard.render.com) with GitHub and choose **New → Blueprint**.
2. Select this repository. Render reads [`render.yaml`](../render.yaml) and lists the services it will create.
3. Paste your Atlas connection string each time Render asks for `MONGODB_URI`.
4. Choose **Deploy Blueprint**. This also creates the other two backend projects.

To deploy only this API, choose **New → Web Service** instead and enter these settings. Render does not read `render.yaml` here:

| Setting | Value |
| --- | --- |
| Root Directory | `backend-mongodb` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Environment variable | `MONGODB_URI`, set to your Atlas connection string |

If the build fails with `Could not read package.json`, the Root Directory is missing.

The API is then at your service's address followed by `/api/books`. It has no API key, so anyone with the address can add, change or delete books. Use it for practice only; the [Expense Tracker API](../expense-tracker-api/) shows how to add a key.

On the free plan, a service sleeps after 15 minutes without requests. The next request takes about a minute while it wakes up. Your books stay in Atlas.

## What changed from the Tasks API

| Tasks API | Books API |
| --- | --- |
| Array in `data/tasks.ts` | MongoDB collection, reached through `models/bookModel.ts` |
| Functions answer immediately | Functions are `async` and `await` the database |
| Checks written by hand in middleware | Rules written in the Mongoose schema |
| Ids are 1, 2, 3 | Ids are created by MongoDB, such as `6770f1c2a4b5c6d7e8f90123` |
