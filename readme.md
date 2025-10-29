# Tally Counter REST API

A minimal Express-based REST API with in-memory tally counter and structured logging via Winston. Includes Mocha + Chai tests and a clean repo setup.

## Tech & Versions

- **Node.js:** 22.19.0 (tested)
- **Express:** 4.18.2
- **Winston:** 3.11.0
- **Mocha:** 11.7.4 (dev)
- **Chai:** 6.2.0 (dev)
- **Nodemon:** 3.1.10 (dev)

> The above versions are the ones used and tested. Newer stable versions may work, but are not guaranteed.

## Getting Started

```bash
# install dependencies
npm install

# run the API
npm start
# → listens on http://localhost:3000 (or PORT env var)

# run tests (Mocha + Chai)
npm test
