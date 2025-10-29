/**
 * @fileoverview Application logger configured with Winston.
 *
 * Creates the `logs/` directory (if missing) and writes:
 *  - console: human-readable output
 *  - logs/combined.log: line-only messages for all levels ≥ info
 *  - logs/error.log: line-only messages for level = error
 * Captures and writes:
 *  - logs/exceptions.log: uncaught exceptions
 *  - logs/rejections.log: unhandled promise rejections
 *
 * Behavior:
 * - When `NODE_ENV === 'test'`, all logging is silenced (`silent: true`).
 */

const fs = require('fs');
const { createLogger, transports, format } = require('winston');

fs.mkdirSync('logs', { recursive: true });

/** True when running tests; disables all logging output. */
const isTest = process.env.NODE_ENV === 'test';

/** File formatter: write only the message text per line. */
const lineOnly = format.printf(({ message }) => message);

/** @type {import('winston').Logger} */
const logger = createLogger({
    level: 'info',
    silent: isTest,
    transports: [
        new transports.Console({ format: format.simple() }),
        new transports.File({ filename: 'logs/combined.log', format: lineOnly }),
        new transports.File({ filename: 'logs/error.log', level: 'error', format: lineOnly })
    ],
    exceptionHandlers: [new transports.File({ filename: 'logs/exceptions.log', format: lineOnly })],
    rejectionHandlers: [new transports.File({ filename: 'logs/rejections.log', format: lineOnly })]
});

module.exports = logger;
