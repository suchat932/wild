# Wild To-do List

A lightweight, responsive to-do application built with HTML, CSS, and vanilla JavaScript.

## Features

- Add and delete tasks
- Mark tasks as complete or active
- Filter by all, active, and completed tasks
- Clear all completed tasks
- Persist tasks in browser `localStorage`
- Responsive layout for desktop and mobile

## Run locally

Open `index.html` in a browser, or serve the repository directory:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Data storage

Tasks are stored under the `wild-todos` key in the browser's `localStorage`. Data remains available after refreshing or closing the page and is isolated to the browser and origin.
