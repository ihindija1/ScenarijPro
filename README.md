# ScenarijPro

[Open the live demo](https://scenarijpro-production.up.railway.app)

Railway deploys the [`portfolio-demo` branch](https://github.com/ihindija1/ScenarijPro/tree/portfolio-demo). That branch uses the same editor and API, with hosting-specific database settings and startup behavior that preserves saved scenarios. The live demo uses a shared MySQL database with sample data, so use example text when trying it.

A full-stack collaborative screenwriting application. ScenarijPro lets users create and edit structured screenplays while protecting concurrent changes through line-level and character-level locking.

## Features

- Create a screenplay from the Projects page and open an existing one by ID in the editor. The example cards on the Projects page are static.
- Edit a screenplay as an ordered set of linked lines
- Lock individual lines while a user is editing them
- Lock and rename characters consistently across a screenplay
- Automatically wrap long text into screenplay lines
- Track changes as deltas
- Create checkpoints and retrieve a reconstructed version of the screenplay at a checkpoint through the API
- Serve the frontend and REST API from the same Express application
- Persist scenarios, lines, deltas, and checkpoints in MySQL

## Tech stack

- **Frontend:** Vanilla JavaScript, HTML, CSS
- **Backend:** Node.js, Express
- **Database:** MySQL with Sequelize ORM
- **Testing:** Mocha, Chai, Supertest
- **Deployment:** Docker and Docker Compose

## Architecture

```text
ScenarijPro/
├── backend/
│   ├── models/       Sequelize models and relationships
│   ├── server.js     Express API and static file server
│   ├── storage.js    Persistence operations
│   ├── locks.js      In-memory concurrency locks
│   └── wrap.js       Screenplay line wrapping utilities
├── public/
│   ├── html/         Projects, user, and writing screens
│   ├── js/           UI behavior and API integration
│   └── css/          Page-specific styles
├── testovi/          API and concurrency tests
├── Dockerfile
└── docker-compose.yml
```

## Getting started with Docker

The commands in this section apply to the original local setup on `main`. Use a disposable database with this setup because the application recreates its tables on startup. To run the `portfolio-demo` branch locally with Docker, set `SCENARIJ_DB_PASSWORD` in your shell or in an untracked `.env` file before running Compose. The Railway deployment uses `MYSQL_URL`.

### Prerequisites

- Docker
- Docker Compose

Build and start the application and MySQL database:

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000) and choose **Novi projekat** to open a new screenplay in the editor.

Stop the services with:

```bash
docker compose down
```

Add `-v` only when you also want to remove the local database volume.

## Run without Docker

1. Start a MySQL database named `wt26`.
2. Update the Sequelize connection in `backend/db.js` for your local environment.
3. Install dependencies and start the server:

```bash
cd backend
npm install
node server.js
```

## Testing

The API tests expect a local application on port `3000` with the sample scenario. Run them against a disposable local database because they modify that scenario.

```bash
npm install
npx mocha testovi/testS3.js
```

The tests cover lock handoffs and conflicts, automatic line wrapping, character renaming, and retrieving deltas after a timestamp.

## Main API areas

- `POST /api/scenarios` - create a screenplay
- `GET /api/scenarios/:id` - retrieve ordered screenplay content
- `POST /api/scenarios/:id/lines/:lineId/lock` - acquire a line lock
- `PUT /api/scenarios/:id/lines/:lineId` - update a locked line
- `POST /api/scenarios/:id/characters/lock` - acquire a character lock
- `POST /api/scenarios/:id/characters/update` - rename a character
- `GET /api/scenarios/:id/deltas` - retrieve changes after a timestamp
- `POST /api/scenarios/:id/checkpoint` - create a checkpoint
- `GET /api/scenarios/:id/restore/:checkpointId` - reconstruct an earlier state

## Current limitations

- Locks are stored in memory and are reset when the server restarts.
- The original local setup on `main` defines its database connection in code. The hosted demo reads its connection from an environment variable.
- Authentication and multi-instance lock coordination are outside the current project scope.

## What this project demonstrates

- Designing a REST API for collaborative editing
- Handling concurrency conflicts with explicit locking
- Modeling version history with deltas and checkpoints
- Integrating Express, Sequelize, and MySQL
- Containerizing a multi-service application with Docker Compose
