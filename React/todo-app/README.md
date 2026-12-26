# Daystack

A todo app that shows how full your day is. Every task is a block sized by the
time it needs, stacked against an 8-hour day.

Built with React, TypeScript, Tailwind CSS v4, Motion and Vite.

## Run it

```bash
cd React/todo-app
npm install
npm run dev
```

| Command             | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the dev server                 |
| `npm run build`     | Type-check and build into `live/`    |
| `npm run preview`   | Serve the production build locally   |
| `npm run typecheck` | Type-check only                      |

## Publish changes

The built app in `live/` is committed, because GitHub Pages serves the repository
as it is. After changing the source, run `npm run build` and commit `live/` too.

## Where things are

- `src/App.tsx`: task state, filters, undo and page layout
- `src/components/`: the add form, task row, day stack and icons
- `src/lib.ts`: types, lists, durations and helper functions
- `src/useStoredState.ts`: state saved to localStorage
- `src/index.css`: Tailwind theme colours for light and dark
