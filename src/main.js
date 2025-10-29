/**
 * @fileoverview Express entry point.
 *
 * Wires routes, provides a 404 fallback, and starts the HTTP server only when
 * executed directly (not when required by tests). Logs MAIN lifecycle events.
 *
 * Environment:
 * - PORT: optional port to listen on (default: 3000)
 *
 * Exports:
 * - Express `app` for test harnesses (Mocha/Chai).
 *
 * @example
 * // Run the server:
 * // $ node src/main.js
 *
 * @example
 * // Use in tests:
 * const app = require('./main');
 */

const express = require('express');
const logger = require('./logger');
const routes = require('./routes');

/** @type {import('express').Express} */
const app = express();

app.use('/', routes);

// 404 fallback (JSON)
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

// Start server only when the file is run directly: `node src/main.js`
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    const server = app.listen(PORT, () => {
        logger.info('[MAIN] Starting');
        logger.info(`[MAIN] Listening http://localhost:${PORT}`);
    });

    /**
     * Graceful shutdown handler for SIGINT/SIGTERM.
     * Closes the HTTP server and exits the process.
     */
    const stop = () => {
        logger.info('[MAIN] Stopping');
        server.close(() => process.exit(0));
    };

    process.on('SIGINT', stop);
    process.on('SIGTERM', stop);
}

module.exports = app;
