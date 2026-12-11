# ScenarijPro

[Open the live demo](https://scenarijpro-production.up.railway.app)

ScenarijPro is a collaborative screenplay editor. Users can lock individual lines while editing and lock a character while renaming it throughout the screenplay.

Railway runs the [`portfolio-demo` branch](https://github.com/ihindija1/ScenarijPro/tree/portfolio-demo) and preserves saved screenplays in a shared MySQL database. Use sample text when trying the demo.

## Features

- Create a screenplay from the Projects page and open an existing one by ID in the editor. The example cards on the Projects page are static.
- Wrap long text into screenplay lines automatically.
- Record changes as deltas and reconstruct earlier versions from checkpoints through the API.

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

## Current limitations

- Locks are stored in memory and are reset when the server restarts.
- Authentication and multi-instance lock coordination are outside the current project scope.
