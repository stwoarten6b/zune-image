# Uranus Backend

REST API service for NFT-related metadata and lifecycle actions (minting records, lookups, ownership updates, burns). Built with **Express** and **TypeScript**, backed by **MongoDB**, with interactive documentation powered by **OpenAPI / Swagger**.

---

## Overview

This service exposes HTTP endpoints under `/api` for storing and querying Solana NFT cache data (wallet, mint address, token metadata, authorities, and related fields). It connects to MongoDB on startup and serves a Swagger UI for exploring and testing endpoints locally.

---

## Requirements

| Tool | Version |
|------|---------|
| [Node.js](https://nodejs.org/) | **≥ 18.19.1** (see `package.json` → `engines`) |
| [MongoDB](https://www.mongodb.com/) | Compatible deployment or local instance (connection string via env) |
| Package manager | **Yarn** (recommended; lockfiles present for Yarn / pnpm) |

---

## Quick start

### 1. Install dependencies

```bash
yarn install
```

### 2. Configure environment

Create a `.env` file in the project root (same folder as `package.json`). The application loads configuration via [`dotenv`](https://github.com/motdotla/dotenv).

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | Yes | TCP port the HTTP server listens on (e.g. `4000`). |
| `DATABASE_URL` | Yes | MongoDB connection string passed to Mongoose (`mongoose.connect`). |

Example:

```env
PORT=4000
DATABASE_URL=mongodb://localhost:27017/your-database-name
```

### 3. Run in development

Runs the TypeScript entrypoint with live reload via **nodemon**:

```bash
yarn dev
```

You should see the server listening on the configured port and a successful database connection message in the console.

### 4. Production-style run

Compile TypeScript to JavaScript, then start Node using the compiled output:

```bash
yarn build
yarn start
```

The compiled server runs from `./build/src/index.js`.

---

## API summary

Base path for NFT routes: **`/api`**.

| Method | Path | Purpose |
|--------|------|---------|
| `GET` | `/` | Simple health response (“BE is running”). |
| `POST` | `/api/nft/mint` | Persist a new NFT record. |
| `GET` | `/api/nft/all` | List all cached NFT documents. |
| `POST` | `/api/nft/metadata` | Fetch full record by `position` (JSON body). |
| `POST` | `/api/nft/metadata/update` | Update wallet (`owner`) for a given `mintAddress`. |
| `POST` | `/api/nft/burn` | Remove record by `mintAddress`. |

Request and response shapes follow the handlers in `src/controllers/nftController.ts` and the Mongoose schema in `src/models/nftCache.ts`.

---

## Interactive documentation (Swagger)

After the server is running, open:

**`/api-docs`**

Swagger UI is wired in `src/utils/swagger.ts` and documents controllers under `src/controllers/*.ts`.

---

## NPM scripts

| Script | Command | Description |
|--------|---------|-------------|
| Development | `yarn dev` | Start `nodemon` on `./src/index.ts`. |
| Build | `yarn build` | Run `tsc -p .` (output in `build/`). |
| Start | `yarn start` | Run compiled `./build/src/index.js`. |
| Lint | `yarn lint` | ESLint across the repo. |
| Lint (fix) | `yarn lint:fix` | ESLint with auto-fix. |

`yarn prebuild` runs lint with fix before `build`; `yarn precommit` runs lint.

---

## Project layout

```
src/
├── index.ts              # Bootstraps DB connection and HTTP listener
├── app.ts                # Express app: middleware, `/api` routes, Swagger, errors
├── config/
│   └── db.ts             # MongoDB connection
├── controllers/
│   └── nftController.ts  # NFT route handlers
├── models/
│   └── nftCache.ts       # Mongoose schema for NFT cache
├── routes/
│   └── nft.ts            # NFT router mounted at `/api`
├── middlewares/
└── utils/
    └── swagger.ts        # OpenAPI / Swagger UI setup
```

---

## Process managers

Example PM2 configuration files are included (`ecosystem.config.json`, `pm2.dev.config.js`, `pm2.prod.config.js`). Adjust `script`, `args`, and environment variables to match your deployment before using them in production.

---

## License

**ISC** — see `package.json` for author attribution.

---

## Contributing

1. Follow existing lint rules (`yarn lint`).
2. Prefer small, focused changes that match patterns already used in `src/`.

If you extend functionality that requires new secrets or integrations, document any additional environment variables in this README so operators can configure deployments safely.
