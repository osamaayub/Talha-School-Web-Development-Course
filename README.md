# Web Development Course

A hands-on web development course repository: HTML, CSS, JavaScript, React and backend basics taught through real projects, from a first tribute page to an animated portfolio, a car showroom with a finance calculator, a React todo app and REST APIs with and without a database.

**Live demo:** https://osamaayub.github.io/Talha-School-Web-Development-Course/

## 📋 Contents

- [Course Path](#-course-path)
- [Live Projects](#-live-projects-github-pages)
- [Project Structure](#️-project-structure)
- [Getting Started](#-getting-started)
- [Modules](#-modules): [HTML](#html), [CSS](#css), [JavaScript](#javascript), [React](#react), [Backend](#backend)
- [Technologies Used](#️-technologies-used)
- [Deployment](#-deployment)
- [Learning Outcomes](#-learning-outcomes)

## 🧭 Course Path

Work through the modules in order. Each one builds on the one before.

| Step | Module | What you learn | Finish with |
| --- | --- | --- | --- |
| 1 | [HTML](#html) | Page structure, semantic elements, links, images, forms | Shoe Website, Ember & Oak multi-page site |
| 2 | [CSS](#css) | Box model, Flexbox, Grid, responsive layouts, animations, themes | Car Showroom, Restaurant, Aurora Coffee |
| 3 | [JavaScript](#javascript) | Variables to objects, errors, DOM, events, saved data | Urban Plants, Color Generator |
| 4 | [React](#react) | Components, props, state, custom hooks, TypeScript, Tailwind CSS | Daystack todo app |
| 5 | [Backend](#backend) | Node.js, Express, REST routes, CRUD, validation, status codes, MongoDB, API keys, deployment | Tasks API, Books API, Expense Tracker API |

## 🌐 Live Projects (GitHub Pages)

Every push to `main` is published automatically (see [Deployment](#-deployment)). Base URL:
`https://osamaayub.github.io/Talha-School-Web-Development-Course/`

**HTML**

| Project | Path | What it shows |
| --- | --- | --- |
| 📄 **Introduction to HTML** | [`/HTML/projects/introduction/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/HTML/projects/introduction/) | Basic HTML structure and concepts |
| 🌾 **Tribute Page** | [`/HTML/projects/tribute-page/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/HTML/projects/tribute-page/) | Semantic, accessible tribute to Dr. Norman Borlaug |
| 🙋 **Personal Portfolio** | [`/HTML/projects/personal-portfolio/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/HTML/projects/personal-portfolio/) | A first portfolio page |
| 👟 **Shoe Website** | [`/HTML/projects/ShoeWebsite/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/HTML/projects/ShoeWebsite/) | Multi-page sneaker site with validated sign-in and sign-up forms |
| 🍽️ **Ember & Oak (multi-page)** | [`/HTML/projects/food-website/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/HTML/projects/food-website/) | Multi-page restaurant site: home, filterable menu, about, contact form, login & register with validation |

**CSS**

| Project | Path | What it shows |
| --- | --- | --- |
| 📐 **Introduction to CSS** | [`/CSS/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/CSS/) | CSS basics and the box model |
| 📦 **Flexbox MasterClass** | [`/CSS/flexbox/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/CSS/flexbox/) | Flexbox layout experiments |
| 👗 **StyleHub** | [`/CSS/LandingPage/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/CSS/LandingPage/) | Fashion e-commerce landing page |
| 🧭 **Orbit Navbar** | [`/CSS/Navbar/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/CSS/Navbar/) | Responsive navigation with smooth menu close |
| 🛍️ **Shopping Cards** | [`/CSS/ShopCards/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/CSS/ShopCards/) | Product card grid design (the site root redirects here) |
| ✨ **CSS Animations** | [`/CSS/animations/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/CSS/animations/) | 12 documented animation examples (keyframes, transitions, 3D, scroll-driven) |
| 👨‍💻 **Animated Portfolio** | [`/CSS/Portfolio/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/CSS/Portfolio/) | MERN developer portfolio, light/dark themes, scroll reveals, project filter |
| 🚗 **Car Showroom** | [`/CSS/CarWebsite/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/CSS/CarWebsite/) | Inline-SVG cars with live recoloring, filters, finance calculator, test-drive booking |
| 🍽️ **Restaurant (Ember & Oak)** | [`/CSS/RestaurantWebsite/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/CSS/RestaurantWebsite/) | Filterable menu, order cart with drawer, reservations with live time slots, open-now status |
| ☕ **Aurora Coffee** | [`/CSS/FinalLandingPage/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/CSS/FinalLandingPage/) | Capstone landing page: theme toggle, coffee filters, box-builder price calculator, testimonial carousel, validated subscribe form with email delivery |

**JavaScript**

| Project | Path | What it shows |
| --- | --- | --- |
| 📘 **JavaScript Basics** | [`/javaScript/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/javaScript/) | Interactive lessons, a quiz and links to the coding exercises |
| 🎂 **Age Calculator** | [`/javaScript/exercises/age-calculator/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/javaScript/exercises/age-calculator/) | Date math exercise: years, months, days, next-birthday countdown |
| 💬 **Quote Generator** | [`/javaScript/exercises/quote-generator/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/javaScript/exercises/quote-generator/) | Modern responsive quote generator with copy and keyboard controls |
| 🌿 **Urban Plants** | [`/javaScript/projects/urban-plants/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/javaScript/projects/urban-plants/) | JavaScript plant-shop landing page: filters, search, sorting, cart drawer |
| 🎨 **Color Generator** | [`/javaScript/projects/color-generator/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/javaScript/projects/color-generator/) | Palette generator: harmony modes, locks, copy, saved favorites |

**React**

| Project | Path | What it shows |
| --- | --- | --- |
| ✅ **Daystack** | [`/React/todo-app/live/`](https://osamaayub.github.io/Talha-School-Web-Development-Course/React/todo-app/live/) | React + TypeScript + Tailwind todo app: tasks stack up against an 8-hour day, drag to reorder, undo, themes |

**Backend**

GitHub Pages only serves static files, so the [backend projects](#backend) run elsewhere:

| Project | Where it runs | What it shows |
| --- | --- | --- |
| 🗒️ **Tasks API** | [On your computer](backend/README.md#run-it) | CRUD with Express and TypeScript, no database |
| 📚 **Books API** | [Live on Render](https://talha-school-web-development-course.onrender.com/api/books) | CRUD with MongoDB and Mongoose. The link shows the list of books; the first visit can take about a minute |
| 💰 **Expense Tracker API** | [Live on Vercel](https://expense-tracker-api-kappa-one.vercel.app) | Filters, spending summary and API key. The link shows the status page; the expenses need a key |

## 🗂️ Project Structure

```
WebDevelopmentCourse/
├── README.md                          # Main project documentation
├── index.html                         # Site root: redirects to CSS/ShopCards/
├── vercel.json                        # Vercel config (serves CSS/ShopCards)
├── render.yaml                        # Render config (the three backend projects)
├── netlify.toml                       # Netlify config (publishes CSS/ShopCards)
├── .github/workflows/deploy.yml       # GitHub Pages deployment workflow
├── .prettierrc                        # Code formatting configuration
├── HTML/                              # HTML module
│   ├── README.md                      # HTML module documentation
│   └── projects/
│       ├── introduction/              # Introduction to HTML
│       ├── tribute-page/              # Tribute page for Dr. Norman Borlaug
│       ├── personal-portfolio/        # First (plain HTML) personal portfolio
│       ├── ShoeWebsite/               # Multi-page shoe site with form validation
│       └── food-website/              # Ember & Oak multi-page food site (menu, about, contact, auth)
├── CSS/                               # CSS module
│   ├── index.html                     # CSS basics / box model intro
│   ├── styles/                        # Shared intro styles
│   ├── flexbox/                       # Flexbox MasterClass
│   ├── LandingPage/                   # StyleHub fashion landing page (HTML/CSS/JS)
│   ├── Navbar/                        # Orbit responsive navbar (HTML/CSS/JS)
│   ├── ShopCards/                     # Shopping cards design (HTML/CSS/JS)
│   ├── animations/                    # 12 CSS animation examples
│   ├── Portfolio/                     # Animated MERN developer portfolio
│   ├── CarWebsite/                    # Velocity Motors car showroom
│   ├── RestaurantWebsite/             # Ember & Oak restaurant (menu, cart, reservations)
│   └── FinalLandingPage/              # Aurora Coffee capstone landing page (HTML/CSS/JS)
├── javaScript/                        # JavaScript fundamentals module
│   ├── index.html                     # Interactive JavaScript lessons
│   ├── script.js                      # Lesson and quiz examples
│   ├── styles.css                     # Module presentation
│   ├── README.md                      # JavaScript module notes
│   ├── exercises/                     # Interactive coding exercises
│   │   ├── basic-calculator/          # Arithmetic operators practice
│   │   ├── string-literals/           # Quotes, escaping, template literals
│   │   ├── if-else-challenge/         # Movie ticket pricing challenge
│   │   ├── loops/                     # for/while/for...of + FizzBuzz
│   │   ├── functions/                 # Parameters, return values, discountPrice
│   │   ├── arrays/                    # Indexing, push/pop, map/filter/reduce
│   │   ├── objects/                   # Properties, nesting, methods, describeUser
│   │   ├── errors/                    # try...catch, throwing errors
│   │   ├── age-calculator/            # Date math: age in years/months/days
│   │   ├── dom-manipulation/          # DOM selection and updates
│   │   └── quote-generator/           # Random quote generator with copy
│   └── projects/                      # Larger JavaScript projects
│       ├── urban-plants/              # Plant-shop landing page (filters, cart)
│       └── color-generator/           # Color palette generator (harmony, locks)
├── React/                             # React module
│   └── todo-app/                      # Daystack todo app (React, TypeScript, Tailwind)
│       ├── src/                       # Source code: edit this
│       └── live/                      # Built app that GitHub Pages serves
├── backend/                           # Backend module: Tasks API (Node.js, Express, TypeScript)
│   ├── README.md                      # Setup, endpoints and examples
│   ├── server.ts                      # Starts the app and connects everything
│   ├── routes/                        # Which URL and method runs which function
│   ├── middleware/                    # Finds tasks, checks input, handles errors
│   ├── controllers/                   # Create, read, update and delete logic
│   ├── data/                          # In-memory array used instead of a database
│   └── types/                         # Shared TypeScript types
├── backend-mongodb/                   # Backend module: Books API (adds MongoDB with Mongoose)
│   ├── README.md                      # Setup, endpoints and examples
│   ├── .env.example                   # Settings to copy into .env
│   ├── server.ts                      # Connects to MongoDB, then starts the app
│   ├── config/                        # The database connection
│   ├── routes/                        # Which URL and method runs which function
│   ├── controllers/                   # Create, read, update and delete logic
│   ├── models/                        # What a book looks like and its rules
│   └── middleware/                    # Turns errors into JSON responses
├── expense-tracker-api/               # Backend module: Expense Tracker API (filters, summary, API key)
│   ├── README.md                      # Setup, endpoints, examples and deployment
│   ├── .env.example                   # Settings to copy into .env
│   ├── server.ts                      # Connects to MongoDB, then starts the app
│   ├── config/                        # The database connection
│   ├── routes/                        # Which URL and method runs which function
│   ├── middleware/                    # Checks the API key, handles errors
│   ├── controllers/                   # CRUD, filters and summary
│   └── models/                        # What an expense looks like and its rules
└── docs/                              # Course documentation
    ├── README.md                      # Documentation overview and guide
    ├── course-notes.md                # Course notes and learning materials
    ├── resources.md                   # External learning resources
    ├── tribute-page-guide.md          # Tribute page project guide
    ├── StyleHub-README.md             # StyleHub project overview
    ├── StyleHub-Technical-Docs.md     # StyleHub technical documentation
    ├── StyleHub-User-Guide.md         # StyleHub user guide
    ├── SneakerHub-README.md           # Shoe website (SneakerHub) documentation
    ├── ebooks/                        # Ebooks and learning materials
    ├── slides/                        # Presentation slides
    └── templates/                     # Templates and reference materials
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Edge, Firefox or Safari)
- A code editor (VS Code recommended)
- Node.js 22.18 or newer (required for the React app and the backend projects, optional for a local server elsewhere)
- MongoDB, on your computer or on MongoDB Atlas (only for the Books API and the Expense Tracker API)

### Run a project locally
1. Clone the repository:
   ```bash
   git clone https://github.com/osamaayub/Talha-School-Web-Development-Course.git
   cd Talha-School-Web-Development-Course
   ```
2. Open any project folder, for example the car showroom:
   ```bash
   cd CSS/CarWebsite
   ```
3. Open `index.html` in your browser, or serve it locally:
   ```bash
   npx serve .
   ```

The HTML, CSS and JavaScript projects need no build step or dependencies.

### Run the React app locally

```bash
cd React/todo-app
npm install
npm run dev
```

Then open the address shown in the terminal.

### Run the backend locally

```bash
cd backend
npm install
npm run dev
```

Then open `http://localhost:3000/api/tasks` to see the sample tasks.

The Books API and the Expense Tracker API also need MongoDB and a `.env` file. Follow the steps in the [Books README](backend-mongodb/README.md#run-it) or the [Expense Tracker README](expense-tracker-api/README.md#run-it).

## 📖 Modules

### HTML
- [**Introduction**](HTML/projects/introduction/): basic HTML structure and concepts
- [**Tribute Page**](HTML/projects/tribute-page/): a semantic, accessible tribute to Dr. Norman Borlaug ([guide](docs/tribute-page-guide.md))
- [**Personal Portfolio**](HTML/projects/personal-portfolio/): a first, plain-HTML portfolio page
- [**Shoe Website**](HTML/projects/ShoeWebsite/): multi-page sneaker site with sign-in / sign-up forms and client-side validation ([docs](docs/SneakerHub-README.md))
- [**Ember & Oak Food Website**](HTML/projects/food-website/): multi-page restaurant site (`HTML/projects/food-website/`) — home, menu with category/dietary/price filters, about, contact form, and login/register pages with inline validation, shared design system and responsive layout

### CSS
- [**Introduction to CSS**](CSS/index.html): CSS basics and the box model
- [**Flexbox MasterClass**](CSS/flexbox/): alignment, direction, wrapping and spacing
- [**StyleHub Landing Page**](CSS/LandingPage/): fashion e-commerce landing page ([overview](docs/StyleHub-README.md), [technical docs](docs/StyleHub-Technical-Docs.md), [user guide](docs/StyleHub-User-Guide.md))
- [**Orbit Navbar**](CSS/Navbar/): responsive navigation with a polished contact section
- [**Shopping Cards**](CSS/ShopCards/): product card grid with badges and hover effects
- [**CSS Animations**](CSS/animations/): `@keyframes`, transitions, 3D transforms, staggered delays, skeleton loaders and scroll-driven animation, each with its code shown
- [**Animated Portfolio**](CSS/Portfolio/): dark and light themes, word-by-word hero reveal, sliding nav indicator, filterable project cards with 3D tilt, validated contact form
- [**Car Showroom (Velocity Motors)**](CSS/CarWebsite/): see below
- [**Restaurant (Ember & Oak)**](CSS/RestaurantWebsite/): see below
- [**Aurora Coffee (capstone)**](CSS/FinalLandingPage/): `CSS/FinalLandingPage/` — a landing page combining everything learned so far: semantic HTML, CSS custom properties with light/dark themes, Flexbox/Grid, keyframe animations, filterable coffee catalog, a live box-builder price calculator, testimonial carousel, `localStorage` persistence, `IntersectionObserver` reveals and a validated subscribe form that delivers through FlowForm

#### Featured project: Car Showroom (`CSS/CarWebsite`)
A fictional dealership site built to practice layout, animation and JavaScript state together.

- **Hero**: a drive-in animation, scrolling road, speed lines and spinning wheels; the car recolors automatically or from the swatches
- **Showroom**: six models rendered as inline SVG, filterable by SUV / Sedan / Sport / Electric, each recolorable with a color swatch
- **Finance calculator**: pick a car or enter a price, then adjust down payment, APR and term for the monthly payment, total interest and total cost (handles 0% APR)
- **Test-drive booking**: inline field validation (including a no-past-dates check) and an animated confirmation
- **Quality**: keyboard accessible, responsive down to phone width, respects `prefers-reduced-motion`
- *Brand, models, prices and specs are fictional demo data, and the booking form does not send anything.*

#### Featured project: Restaurant (`CSS/RestaurantWebsite`)
A fictional wood-fired restaurant with a warm, editorial design (Playfair Display + DM Sans) and every dish drawn as inline SVG.

- **Open-now status**: computed from the visitor's clock against per-weekday opening hours, refreshed every minute; today's row is highlighted in the hours table
- **Menu**: course tabs plus Vegetarian / Vegan / Gluten-free toggles that combine, with a live result count and an empty state
- **Order cart**: add dishes, change quantities in a slide-in drawer (focus trap, Escape to close), see subtotal, 8% tax and total; the cart persists in `localStorage`; "Place order" shows a demo confirmation
- **Today's special**: picked by weekday and one tap from the hero to the cart
- **Design**: arched hero with a rotating seal, shaded SVG dishes on course-tinted discs, "Signature" tags, a dark five-course tasting band, a dark reservation band, an illustrated SVG map and a paper-grain texture
- **Reservations**: time slots are generated from the chosen day's hours, past times are hidden for today, parties of 9+ get a note, and fields validate inline
- **Quality**: keyboard accessible, responsive down to phone width, respects `prefers-reduced-motion`
- *The restaurant, menu, prices, address and contact details are fictional demo data (the email uses the reserved `.example` domain), and nothing is sent or stored.*

### JavaScript

Start with the [interactive lessons](javaScript/) ([module notes](javaScript/README.md)). The dedicated JavaScript basics module contains interactive examples for variables, data types, string literals, operators, conditions, loops, functions, arrays, objects, DOM manipulation and events. Separate coding exercises, each with runnable examples, test cases, hints and bonus challenges:

- [Basic Calculator](javaScript/exercises/basic-calculator/) — arithmetic operators
- [String Literals](javaScript/exercises/string-literals/) — quotes, escaping and template literals
- [If/Else Challenge](javaScript/exercises/if-else-challenge/) — movie ticket pricing
- [Loops](javaScript/exercises/loops/) — `for`, `while`, `for...of` and FizzBuzz
- [Functions](javaScript/exercises/functions/) — parameters, return values and `discountPrice`
- [Arrays](javaScript/exercises/arrays/) — indexing, `push`/`pop`, `map`/`filter`/`reduce` and `totalPrice`
- [Objects](javaScript/exercises/objects/) — properties, nesting, methods and `describeUser`
- [Errors](javaScript/exercises/errors/) — `try...catch`, throwing errors and a `withdraw` challenge
- [Age Calculator](javaScript/exercises/age-calculator/) — date math: age in years, months and days
- [DOM Manipulation](javaScript/exercises/dom-manipulation/) — selecting and updating page elements
- [Quote Generator](javaScript/exercises/quote-generator/) — random quotes with copy to clipboard
- [Urban Plants](javaScript/projects/urban-plants/) — responsive plant-shop landing page with filters, search, sorting and a cart
- [Color Generator](javaScript/projects/color-generator/) — palette generator with harmony modes, locks, copy and saved favorites

### React

[Daystack](React/todo-app/) is a todo app that shows how full your day is ([live demo](https://osamaayub.github.io/Talha-School-Web-Development-Course/React/todo-app/live/)). Each task is a block sized by the time it needs, stacked against an 8-hour day.

- Add tasks with a list and a time, then finish them from the checkbox or the block
- Reorder by dragging or with the arrow keys, rename by double-clicking
- Filter by status, clear finished tasks and undo deletions
- Light and dark themes, with tasks saved in the browser

It practises components, props, state, custom hooks and typed React with TypeScript. See the [app README](React/todo-app/README.md) for commands and code layout.

### Backend

#### 1. Tasks API (no database)

The [Tasks API](backend/) is a small REST API built with Node.js, Express and TypeScript. It keeps tasks in an array in memory instead of a database, so there is nothing else to set up. The data resets when the server restarts.

| Action | Request | Example body |
| --- | --- | --- |
| Create | `POST /api/tasks` | `{ "title": "Buy milk" }` |
| Read all | `GET /api/tasks` | |
| Read one | `GET /api/tasks/1` | |
| Update | `PATCH /api/tasks/1` | `{ "done": true }` |
| Delete | `DELETE /api/tasks/1` | |

It practises routing, middleware, controllers, input validation, HTTP status codes and typed request handling. It is a separate exercise: Daystack saves its tasks in the browser and does not use this API. See the [backend README](backend/README.md) for the folder structure and commands to try.

#### 2. Books API (MongoDB)

The [Books API](backend-mongodb/) has the same five CRUD operations at `/api/books`, but stores its data in MongoDB, so books are still there after a restart. It practises connecting to a database, Mongoose schemas and models, `async`/`await`, and keeping settings in a `.env` file. See its [README](backend-mongodb/README.md) for setup and a comparison with the Tasks API, or open the [live list of books](https://talha-school-web-development-course.onrender.com/api/books).

#### 3. Expense Tracker API (MongoDB, live on Vercel)

The [Expense Tracker API](expense-tracker-api/) records what you spend. On top of CRUD, it filters expenses by category and date, adds up totals per category with a MongoDB aggregation, and only answers requests that send a secret API key. See its [README](expense-tracker-api/README.md) for the endpoints and how to deploy it, or open the [live status page](https://expense-tracker-api-kappa-one.vercel.app).

The [course notes](docs/course-notes.md#backend-module-notes) explain the ideas behind all three projects.

## 🛠️ Technologies Used

- **HTML5**: semantic markup, accessible forms
- **CSS3**: Flexbox, Grid, custom properties, `@keyframes`, transitions, 3D transforms, `prefers-reduced-motion`
- **JavaScript (ES6+)**: DOM APIs, `IntersectionObserver`, `requestAnimationFrame`, event delegation
- **React and TypeScript**: components, hooks, strict typing, Motion animations
- **Tailwind CSS v4**: utility classes, theme tokens, dark mode
- **Node.js and Express 5**: REST APIs, middleware, JSON request handling
- **MongoDB and Mongoose**: schemas, models, validation
- **Tooling**: Git and GitHub, GitHub Actions (Pages), Vite, Prettier

## 🚢 Deployment

The front-end projects are set up for three static hosts, the Expense Tracker API runs on Vercel as its own project, and the Books API runs on Render. All three backend projects can also be deployed to Render.

| Host | Config | Notes |
| --- | --- | --- |
| **GitHub Pages** | [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) | Runs on every push to `main` and publishes the whole repository, so each project is reachable at its folder path. The React app is served from its committed build in `React/todo-app/live/`; run `npm run build` in `React/todo-app` before pushing changes. If a fresh fork shows 404, enable *Settings → Pages → Source: GitHub Actions*. |
| **Netlify** | [`netlify.toml`](netlify.toml) | Publishes `CSS/ShopCards` as the site root, plus the JavaScript module at `/javaScript/`. |
| **Vercel** | [`vercel.json`](vercel.json) | Serves `CSS/ShopCards` at the site root. |
| **Vercel** (Expense Tracker API) | [Setup steps](expense-tracker-api/README.md#deploy-it-to-vercel) | A separate Vercel project with `expense-tracker-api` as its root directory and MongoDB Atlas as its database. Every push to `main` deploys it. |
| **Render** (all three APIs) | [`render.yaml`](render.yaml) | Creates the APIs as free web services: choose **New → Blueprint** on Render and select this repository. [Setup steps](expense-tracker-api/README.md#deploy-it-to-render) |

To make a different project the homepage, point the redirect in the root `index.html` (and the paths in `netlify.toml` / `vercel.json`) at its folder.

## 📝 Code Formatting

This project uses Prettier. Configuration lives in `.prettierrc`:
- Tab width: 2 spaces
- Use tabs: false

## 🤝 Contributing

This is a learning project, but contributions are welcome. Feel free to:
- Fix typos or errors
- Improve code structure or accessibility
- Add new examples
- Enhance documentation

## 📚 Learning Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [freeCodeCamp](https://www.freecodecamp.org/)
- [W3Schools](https://www.w3schools.com/)
- [web.dev Learn](https://web.dev/learn)

## 📄 License

This project is for educational purposes. Feel free to use it for learning and reference.

## 👨‍💻 Author

**Osama Ayub**: MERN stack Software Engineer, Lahore, Pakistan
- GitHub: [@osamaayub](https://github.com/osamaayub)
- Portfolio: https://osamaayubdev.vercel.app/

## 🎯 Learning Outcomes

By working through this repository you will:
- Write semantic, accessible HTML
- Build responsive layouts with Flexbox and Grid
- Create smooth, performant CSS animations and respect reduced-motion settings
- Learn JavaScript from variables and loops to objects, errors and the DOM
- Add interactivity with vanilla JavaScript (filters, calculators, validation, themes)
- Build a typed React app with Tailwind CSS and saved state
- Build a REST API with Node.js, Express and TypeScript
- Store and validate data in MongoDB with Mongoose
- Deploy static sites to GitHub Pages, Netlify and Vercel
- Deploy an API with an online database

## 📞 Support

For questions or issues, see the README in each module's folder, the guides in [`docs/`](docs/), or open an issue on GitHub.

---

**Happy Coding! 🚀**
