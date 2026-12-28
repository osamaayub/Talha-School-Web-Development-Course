# Course Notes

This section contains notes and documentation from the web development course.

## HTML Module Notes

### Basic HTML Structure
- Every HTML document starts with `<!DOCTYPE html>`
- The `<html>` element is the root element
- `<head>` contains metadata and document information
- `<body>` contains visible content

### Important HTML Elements
- **Headings**: `<h1>` through `<h6>` for hierarchical content
- **Paragraphs**: `<p>` for text content
- **Links**: `<a>` for navigation
- **Images**: `<img>` with alt text for accessibility
- **Lists**: `<ul>`, `<ol>`, and `<li>` for organized content
- **Forms**: `<form>`, `<input>`, `<textarea>`, `<button>` for user interaction

### Semantic HTML
- Use semantic elements like `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Improves accessibility and SEO
- Makes code more readable and maintainable

### Meta Tags
- `<meta charset="UTF-8">`: Sets character encoding
- `<meta name="viewport">`: Ensures proper mobile rendering
- `<meta name="description">`: Provides page description for search engines

## CSS Module Notes

### The Box Model
Every element is a box made of content, padding, border and margin, from the inside out.

```css
*,
*::before,
*::after {
  box-sizing: border-box; /* width now includes padding and border */
}
```

### Selectors and Specificity
- `p` selects elements, `.card` selects classes and `#menu` selects one ID
- An ID beats a class, and a class beats an element
- When specificity is equal, the later rule wins
- Prefer classes: they are easy to reuse and to override

### Flexbox
Use Flexbox to lay items out in one direction, as a row or a column.

```css
.navbar {
  display: flex;
  justify-content: space-between; /* along the main axis */
  align-items: center; /* across it */
  gap: 1rem;
  flex-wrap: wrap;
}
```

Practise in [Flexbox MasterClass](../CSS/flexbox/).

### Grid
Use Grid for rows and columns together. This card grid adds columns as space allows, with no media queries:

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
```

See it in [StyleHub](../CSS/LandingPage/).

### Responsive Design
- Start with the small screen, then add `min-width` media queries for larger ones
- Use `clamp(min, preferred, max)` for text and spacing that scale with the screen
- Set `max-width: 100%` on images so they never overflow

```css
h1 {
  font-size: clamp(2rem, 5vw, 3.5rem);
}

@media (min-width: 768px) {
  .layout {
    grid-template-columns: 1fr 2fr;
  }
}
```

### Custom Properties and Themes
Store colours in variables, then change the variables to switch theme.

```css
:root {
  --page: #ffffff;
  --text: #14213d;
}

[data-theme="dark"] {
  --page: #14213d;
  --text: #ffffff;
}

body {
  background: var(--page);
  color: var(--text);
}
```

### Transitions and Animations
- A **transition** animates a change between two states, such as hover
- An **animation** runs through `@keyframes` steps and can repeat
- Animate `transform` and `opacity` where you can, because they are the smoothest
- Turn motion down for people who ask for less

```css
.button {
  transition: transform 0.2s ease;
}

.button:hover {
  transform: translateY(-2px);
}

@media (prefers-reduced-motion: reduce) {
  .button {
    transition: none;
  }
}
```

See 12 examples in [CSS Animations](../CSS/animations/).

## JavaScript Module Notes

Run these ideas in the [interactive lessons](../javaScript/).

### Variables and Data Types
- Use `const` by default, and `let` when the value will change
- Primitive types include strings, numbers, booleans, `null` and `undefined`
- Arrays and objects hold collections of values

```js
const course = "Web Development";
let lessonsDone = 3;
lessonsDone = lessonsDone + 1;

console.log(`${course}: ${lessonsDone} lessons done`);
// Web Development: 4 lessons done
```

### Operators
- `===` compares value and type, so prefer it to `==`
- `+` joins text if either side is a string: `"5" + 1` is `"51"`
- `%` gives the remainder: `7 % 2` is `1`

### Conditions

```js
function ticketType(age) {
  if (age < 13) {
    return "Child";
  } else if (age >= 65) {
    return "Senior";
  } else {
    return "Adult";
  }
}

console.log(ticketType(30)); // Adult
```

### Loops
- `for` repeats a known number of times
- `while` repeats until its condition is false
- `for...of` visits each item in an array or string

```js
for (const letter of "CSS") {
  console.log(letter); // C, then S, then S
}
```

### Functions
Parameters are the names in the definition. Arguments are the values you pass in.

```js
function area(width, height) {
  return width * height;
}

const double = (number) => number * 2;

console.log(double(area(3, 4))); // 24
```

### Arrays
- Indexes start at `0`
- `push` and `pop` change the end of an array, `unshift` and `shift` change the start
- `map`, `filter` and `reduce` leave the original array unchanged

```js
const prices = [10, 25, 40];

console.log(prices.map((price) => price * 2)); // [20, 50, 80]
console.log(prices.filter((price) => price > 20)); // [25, 40]
console.log(prices.reduce((total, price) => total + price, 0)); // 75
```

### Objects

```js
const user = {
  name: "Sara",
  address: { city: "Lahore" },
  greet() {
    return `Hi, I'm ${this.name}`;
  },
};

console.log(user.address.city); // Lahore
console.log(user.greet()); // Hi, I'm Sara
console.log(Object.keys(user)); // ["name", "address", "greet"]
```

### Errors

```js
function withdraw(balance, amount) {
  if (amount > balance) {
    throw new Error("Not enough money");
  }
  return balance - amount;
}

try {
  withdraw(50, 80);
} catch (error) {
  console.log(error.message); // Not enough money
}
```

### DOM and Events
JavaScript finds elements, listens for events and updates the page.

```js
const button = document.querySelector("#add");
const count = document.querySelector("#count");
let total = 0;

button.addEventListener("click", () => {
  total += 1;
  count.textContent = total;
});
```

Use `textContent` for text that people type. Putting it in `innerHTML` can run unwanted code.

### Saving Data
`localStorage` only stores strings, so convert objects and arrays with JSON.

```js
const cart = [{ name: "Fern", quantity: 2 }];
localStorage.setItem("cart", JSON.stringify(cart));

const saved = JSON.parse(localStorage.getItem("cart")) ?? [];
console.log(saved[0].name); // Fern
```

See it in [Urban Plants](../javaScript/projects/urban-plants/).

## React Module Notes

The examples use TypeScript, like the [Daystack todo app](../React/todo-app/).

### Components and Props
A component is a function that returns JSX. Props are the values passed to it.

```tsx
interface GreetingProps {
  name: string;
}

function Greeting({ name }: GreetingProps) {
  return <h1>Hello, {name}</h1>;
}

// Use it like this: <Greeting name="Sara" />
```

### State
State is data that updates the screen when it changes. Always use the setter, and never change state directly.

```tsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button type="button" onClick={() => setCount((current) => current + 1)}>
      Clicked {count} times
    </button>
  );
}
```

### Updating Lists
Create a new array instead of changing the old one:
- **Add:** `setTasks((all) => [...all, newTask])`
- **Remove:** `setTasks((all) => all.filter((task) => task.id !== id))`
- **Change:** `setTasks((all) => all.map((task) => (task.id === id ? { ...task, done: true } : task)))`

Give each item a stable `key`, such as its ID, so React can track it:

```tsx
{tasks.map((task) => (
  <li key={task.id}>{task.title}</li>
))}
```

### Effects
`useEffect` keeps something outside React in step with your state, such as `localStorage` or a timer. Return a function to clean up.

```tsx
useEffect(() => {
  const timer = setTimeout(() => setMessage(null), 5000);
  return () => clearTimeout(timer);
}, [message]);
```

If you can work a value out from existing state while rendering, you don't need an effect.

### Custom Hooks
A custom hook is a function starting with `use` that shares stateful logic between components. Daystack's [`useStoredState`](../React/todo-app/src/useStoredState.ts) works like `useState` but also saves the value in the browser.

### Tailwind CSS
Tailwind styles elements with small utility classes in the markup:

```tsx
<button className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
  Save
</button>
```

- Prefixes such as `sm:` and `lg:` apply a class from that screen width up
- `hover:`, `focus-visible:` and `dark:` apply a class in that state
- Write class names in full: Tailwind can't find names built from pieces, like `` `bg-${color}` ``

### Build and Publish
Browsers can't run TypeScript or JSX directly. `npm run dev` handles this while you work, and `npm run build` creates files that any web host can serve.

## Backend Module Notes

A backend receives requests, works with data and sends responses. The examples come from the three backend projects:

| Project | Data | What it adds |
| --- | --- | --- |
| [Tasks API](../backend/) | Array in memory | Routes, middleware, controllers, status codes |
| [Books API](../backend-mongodb/) ([live](https://talha-school-web-development-course.onrender.com/api/books)) | MongoDB | Mongoose schemas, `async`/`await`, `.env` |
| [Expense Tracker API](../expense-tracker-api/) | MongoDB | Filters, totals, an API key, deployment |

### CRUD and HTTP Methods
CRUD means create, read, update and delete. Each one has its own HTTP method:

| Action | Method | Example | Success status |
| --- | --- | --- | --- |
| Create | POST | `/api/books` | 201 |
| Read | GET | `/api/books` or `/api/books/:id` | 200 |
| Update | PATCH | `/api/books/:id` | 200 |
| Delete | DELETE | `/api/books/:id` | 204 |

Statuses starting with 4 mean the request was wrong: 400 invalid input, 401 missing or wrong key, 404 not found. Those starting with 5 mean the server failed.

### Express Routes
A route connects a method and a URL to a function. `req` is the request and `res` is the response:

```ts
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});
```

- `req.params` holds parts of the URL, such as `:id`
- `req.query` holds filters, such as `?category=food`
- `req.body` holds the JSON that was sent, once `express.json()` has read it

Express checks routes in order, so put `/summary` before `/:id`. Otherwise it treats "summary" as an id.

### Middleware
Middleware runs before the final function. It either sends a response or calls `next()` to continue. The Expense Tracker API uses it to check the API key:

```ts
export function requireApiKey(req: Request, res: Response, next: NextFunction): void {
  const key = process.env.API_KEY;
  if (!key || req.get("x-api-key") !== key) {
    res.status(401).json({ error: "Missing or wrong x-api-key header" });
    return;
  }
  next();
}
```

### MongoDB and Mongoose
MongoDB stores documents, which look like JSON objects, in collections. Mongoose adds a schema: the rules each document must follow.

```ts
const bookSchema = new Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  read: { type: Boolean, required: true, default: false },
});

const BookModel = model("Book", bookSchema);
```

A database takes time to answer, so wait for it with `await`:
- **Create:** `await new BookModel({ title, author }).save()`
- **Read:** `await BookModel.find()` or `await BookModel.findById(id)`
- **Update:** find the document, change it with `book.set(changes)`, then `await book.save()`
- **Delete:** `await BookModel.findByIdAndDelete(id)`

### Adding Up Data
An aggregation makes MongoDB do the maths. This gives the total spent in each category:

```ts
await ExpenseModel.aggregate([
  { $group: { _id: "$category", total: { $sum: "$amount" } } },
]);
```

### Settings and Secrets
Keep passwords and keys in a `.env` file and read them with `process.env.NAME`. Git must ignore `.env`. Share a `.env.example` file with made-up values instead.

### Deployment
A hosted API can't reach a database on your own computer, so it needs an online one such as MongoDB Atlas. The host has its own settings too: changing `.env` on your computer does not change the live API.

If the API works on your computer but shows a 500 error online, read the host's logs. A common cause is that Atlas only accepts connections from the IP addresses in its **Network Access** list.

## Best Practices

### HTML
- Always include proper DOCTYPE
- Use semantic elements
- Ensure proper heading hierarchy
- Include alt text for images
- Validate your HTML

### CSS
- Use external stylesheets
- Follow consistent naming conventions
- Implement responsive design
- Test on multiple browsers
- Optimize for performance

### JavaScript
- Use `const` by default and `===` for comparisons
- Give variables and functions clear names
- Keep each function to one job
- Handle errors and empty results

### React
- Keep components small and focused
- Keep state in the closest parent that needs it
- Never change state directly
- Give list items stable keys

### Backend
- Check everything a client sends, even when using TypeScript
- Use the right status code for each response
- Never commit passwords or keys
- Don't send internal error details to the client

### General
- Keep code clean and well-commented
- Follow accessibility guidelines
- Test on different devices
- Use version control
- Keep learning and practicing

---

*Add your personal notes here as you progress through the course.*
