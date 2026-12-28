# Expense Tracker API

An API for recording what you spend, built with Node.js, Express, TypeScript and MongoDB. It follows on from the [Books API](../backend-mongodb/) and adds filters, a spending summary, an API key and deployment to Vercel.

**Live API:** https://expense-tracker-api-kappa-one.vercel.app (shows a status message; `/api/expenses` needs the key)

## Run it

You need Node.js 22.18 or newer and MongoDB, on your computer or on [MongoDB Atlas](https://www.mongodb.com/atlas).

```bash
cd expense-tracker-api
npm install
cp .env.example .env
npm run dev
```

Open `.env` and replace `change-me` with your own secret key. This command makes one:

```bash
node -e "console.log(crypto.randomUUID())"
```

The API runs at `http://localhost:3002`. `npm run dev` uses nodemon, which restarts the server when you save a file. Node runs the `.ts` files directly but ignores the types, so check them with `npm run typecheck`.

## API key

Every request to `/api/expenses` must send your key in a header named `x-api-key`. Without it, the API answers 401. This matters once the API is online, because anyone could otherwise read or delete your expenses.

There is one key for the whole API, so it suits one person. An app with several users would need accounts and logins instead. Do not put the key in front-end code, where visitors can read it.

## Endpoints

| Action | Method | URL | Success |
| --- | --- | --- | --- |
| Check the API is up (no key needed) | GET | `/` | 200 |
| Create | POST | `/api/expenses` | 201 |
| Read all | GET | `/api/expenses` | 200 |
| Totals by category | GET | `/api/expenses/summary` | 200 |
| Read one | GET | `/api/expenses/:id` | 200 |
| Update | PATCH | `/api/expenses/:id` | 200 |
| Delete | DELETE | `/api/expenses/:id` | 204 |

An expense has these fields:

| Field | Required | Rules |
| --- | --- | --- |
| `title` | Yes | Text |
| `amount` | Yes | More than 0, at most 2 decimal places |
| `category` | Yes | `food`, `transport`, `bills`, `shopping`, `health`, `fun` or `other` |
| `date` | No | A date such as `2026-12-28`. Uses the current time if left out |
| `note` | No | Text |

Read all and the summary accept filters, which you can combine:

```
/api/expenses?category=food
/api/expenses?from=2026-12-01&to=2026-12-31
/api/expenses/summary?from=2026-12-01&to=2026-12-31
```

Both `from` and `to` days are included. Days start and end at midnight UTC.

The summary looks like this:

```json
{
  "total": 62.5,
  "count": 3,
  "byCategory": [
    { "category": "transport", "count": 1, "total": 50 },
    { "category": "food", "count": 2, "total": 12.5 }
  ]
}
```

Errors return `{ "error": "..." }` with status 400 for invalid input, 401 for a missing or wrong key, and 404 when the expense does not exist.

## Try it

With the server running, use a second terminal (Git Bash). Put your own key in the first line:

```bash
KEY=your-key
URL=http://localhost:3002/api/expenses
curl -X POST $URL -H "x-api-key: $KEY" -H "Content-Type: application/json" -d '{"title":"Lunch","amount":12.5,"category":"food"}'
curl "$URL?category=food" -H "x-api-key: $KEY"
curl $URL/summary -H "x-api-key: $KEY"
```

To use Thunder Client in VS Code instead:

1. Create a request with the URL `http://localhost:3002/api/expenses`.
2. In the **Headers** tab, add `x-api-key` with your key as the value.
3. Send a `GET` to list your expenses.
4. To add one, change the method to `POST` and put this in **Body → JSON**:

```json
{
  "title": "Coffee",
  "amount": 350,
  "category": "food"
}
```

For the live API, use `https://expense-tracker-api-kappa-one.vercel.app/api/expenses` and the key saved on Vercel.

## Folder structure

```
expense-tracker-api/
├── server.ts                    # Connects to MongoDB, then starts the app
├── .env.example                 # Settings to copy into .env
├── nodemon.json                 # What nodemon watches and runs
├── config/
│   └── db.ts                    # The MongoDB connection
├── routes/
│   └── expenseRoutes.ts         # Which URL and method runs which function
├── middleware/
│   ├── apiKeyMiddleware.ts      # Checks the x-api-key header
│   └── errorMiddleware.ts       # Turns errors into JSON responses
├── controllers/
│   └── expenseController.ts     # CRUD, filters and summary
└── models/
    └── expenseModel.ts          # What an expense looks like and its rules
```

## Deploy it to Vercel

1. Import the GitHub repository on [Vercel](https://vercel.com/new) and set **Root Directory** to `expense-tracker-api`.
2. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas), with a database user that has a long, random password.
3. In Atlas, open **Network Access** and allow access from anywhere (`0.0.0.0/0`), because Vercel's addresses change. The database is then protected only by its password.
4. In Vercel, open **Settings → Environment Variables** and add `MONGODB_URI` (your Atlas connection string) and `API_KEY` (a long random value).
5. Deploy. After that, every push to `main` deploys the new version. If you change a variable, redeploy to apply it.

If every page shows a 500 error, open the project's **Logs** on Vercel. "Could not connect to MongoDB" means that step 3 or `MONGODB_URI` needs fixing.

## Deploy it to Render

Render is another host, and you can use it instead of Vercel or as well. You need the Atlas cluster and network access from steps 2 and 3 above.

1. Sign in to [Render](https://dashboard.render.com) with GitHub and choose **New → Blueprint**.
2. Select this repository. Render reads [`render.yaml`](../render.yaml) and lists the services it will create.
3. Paste your Atlas connection string each time Render asks for `MONGODB_URI`.
4. Choose **Deploy Blueprint**. This also creates the [Tasks API](../backend/) and the [Books API](../backend-mongodb/).
5. Open the `expense-tracker-api` service, then **Environment**, to copy the `API_KEY` that Render created. It is different from the key on Vercel.

On the free plan, a service sleeps after 15 minutes without requests. The next request takes about a minute while it wakes up.
