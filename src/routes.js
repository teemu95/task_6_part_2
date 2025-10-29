/**
 * @fileoverview Tally counter HTTP routes.
 *
 * Endpoints:
 * - GET /counter-read      → returns current counter value as `{ count }`
 * - GET /counter-increase  → increments by one, returns new `{ count }`
 * - GET /counter-reset     → resets to zero, returns `{ count: 0 }`
 *
 * Logging:
 * - Per request: `[ENDPOINT] <METHOD> '<path>'`
 * - Actions: `[COUNTER] read <n>` | `[COUNTER] increase <n>` | `[COUNTER] zeroed 0`
 *
 * Usage:
 * const routes = require('./routes');
 * app.use('/', routes);
 */

const express = require('express');
const router = express.Router();
const logger = require('./logger');
const counter = require('./counter');

/**
 * Request logger middleware.
 * Logs each incoming request as: `[ENDPOINT] METHOD '/path'`.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} _res
 * @param {import('express').NextFunction} next
 */
router.use((req, _res, next) => {
    logger.info(`[ENDPOINT] ${req.method} '${req.originalUrl}'`);
    next();
});

/**
 * GET /counter-read
 * Returns the current counter value.
 *
 * @route GET /counter-read
 */
router.get('/counter-read', (_req, res) => {
    const val = counter.read();
    logger.info(`[COUNTER] read ${val}`);
    res.json({ count: val });
});

/**
 * GET /counter-increase
 * Increments the counter by one and returns the updated value.
 *
 * @route GET /counter-increase`
 */
router.get('/counter-increase', (_req, res) => {
    const val = counter.increase();
    logger.info(`[COUNTER] increase ${val}`);
    res.json({ count: val });
});

/**
 * GET /counter-reset
 * Resets the counter to zero and returns `{ count: 0 }`.
 *
 * @route GET /counter-reset
 */
router.get('/counter-reset', (_req, res) => {
    counter.reset();
    const val = counter.read(); // 0
    logger.info(`[COUNTER] zeroed ${val}`);
    res.json({ count: val });
});

module.exports = router;
