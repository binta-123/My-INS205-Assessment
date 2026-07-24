# Ledger — A Simple Task List

Ledger is a lightweight, single-page task list built with plain HTML, CSS, and JavaScript. No frameworks, no backend — tasks are saved directly in your browser using `localStorage`, so your list is still there when you come back.

## Features

- Add tasks by typing and pressing **Enter**
- Click a task (or its checkbox) to mark it done
- Delete a task with the **✕** button
- Clear all completed tasks in one click
- Live count of open vs. completed tasks
- Tasks persist across page reloads (stored locally in your browser)

## Tech Stack

- HTML5
- CSS3 (no framework)
- Vanilla JavaScript (no framework)
- Nginx (to serve the app inside Docker)

## Project Structure

```
.
├── Dockerfile
├── .dockerignore
├── .gitignore
├── README.md
└── public/
    ├── index.html
    ├── style.css
    └── app.js
```

## Running Locally (without Docker)

Just open `public/index.html` in a browser. That's it — no build step, no server required.

## Running with Docker

Build the image:

```bash
docker build -t ledger-app .
```

Run the container:

```bash
docker run -d -p 8080:80 ledger-app
```

Then visit **http://localhost:8080** in your browser.

## Pulling from Docker Hub

```bash
docker pull <your-dockerhub-username>/ledger-app:1.0
docker run -d -p 8080:80 <your-dockerhub-username>/ledger-app:1.0
```

## Assignment Notes (INS205)

This project was built to satisfy the INS205 submission requirements:

- **Web Application** — a functional task-list app built from scratch
- **Containerization** — packaged using a minimal `nginx:alpine`-based Dockerfile
- **GitHub** — this repository, made public, containing all project files
- **Docker Hub** — the image is pushed to Docker Hub under a tagged, public repository

## Author

Built as a coursework submission for INS205.
