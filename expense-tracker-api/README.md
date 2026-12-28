# Expense Tracker API

An API for recording what you spend, built with Node.js, Express, TypeScript and MongoDB. It follows on from the [Books API](../backend-mongodb/) and adds filters, a spending summary, an API key and deployment to Vercel.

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

In Thunder Client, add `x-api-key` and your key in the **Headers** tab.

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
2. Add MongoDB Atlas from the project's **Storage** tab. It has a free plan and sets `MONGODB_URI` for you.
3. Add `API_KEY` under **Settings → Environment Variables**, using a long random value.
4. Deploy. After that, every push to `main` deploys the new version.
