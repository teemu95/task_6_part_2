/**
 * @fileoverview Mocha + Chai integration tests for the tally counter API.
 *
 * Boots the exported Express `app` on an ephemeral port, performs real HTTP
 * requests to the three GET endpoints, and asserts observable behavior.
 *
 * Conventions:
 * - `NODE_ENV` is set to `test` so the logger is silent.
 * - Each test `beforeEach` resets the counter to a known state (0).
 */

process.env.NODE_ENV = 'test';

const http = require('http');
const { expect } = require('chai');
const app = require('../src/main');

/**
 * Parsed HTTP response shape used in tests.
 * @typedef {Object} HTTPResult
 * @property {number} status - Numeric HTTP status code.
 * @property {any} body     - JSON-parsed response body.
 */

/**
 * Perform a GET request and parse JSON.
 *
 * @param {string} baseURL - Base URL of the running server (e.g. "http://127.0.0.1:12345").
 * @param {string} path    - Request path (e.g. "/counter-read").
 * @returns {Promise<HTTPResult>} Resolves with status and parsed body.
 *
 * @example
 * const res = await getJSON(baseURL, '/counter-read');
 * expect(res.body).to.have.property('count');
 */
function getJSON(baseURL, path) {
    return new Promise((resolve, reject) => {
        const req = http.request(new URL(path, baseURL), { method: 'GET' }, (res) => {
            let data = '';
            res.on('data', (chunk) => (data += chunk));
            res.on('end', () => {
                try {
                    const body = data ? JSON.parse(data) : {};
                    resolve({ status: res.statusCode, body });
                } catch (e) {
                    reject(e);
                }
            });
        });
        req.on('error', reject);
        req.end();
    });
}

describe('Tally Counter API (Mocha + Chai)', () => {
    /** @type {import('http').Server} */
    let server;
    /** @type {string} */
    let baseURL;

    before((done) => {
        // Listen on an OS-assigned ephemeral port for isolation.
        server = app.listen(0, () => {
            const { port } = server.address();
            baseURL = `http://127.0.0.1:${port}`;
            done();
        });
    });

    after((done) => {
        server.close(done);
    });

    beforeEach(async () => {
        // Ensure known state for each test: count = 0
        await getJSON(baseURL, '/counter-reset');
    });

    it('GET /counter-read returns current count (starts at 0)', async () => {
        const res = await getJSON(baseURL, '/counter-read');
        expect(res.status).to.equal(200);
        expect(res.body).to.have.property('count', 0);
    });

    it('GET /counter-increase increments by one each call', async () => {
        const r1 = await getJSON(baseURL, '/counter-increase');
        expect(r1.status).to.equal(200);
        expect(r1.body.count).to.equal(1);

        const r2 = await getJSON(baseURL, '/counter-increase');
        expect(r2.status).to.equal(200);
        expect(r2.body.count).to.equal(2);
    });

    it('GET /counter-reset zeros the count', async () => {
        await getJSON(baseURL, '/counter-increase'); // -> 1
        const res = await getJSON(baseURL, '/counter-reset');
        expect(res.status).to.equal(200);
        expect(res.body.count).to.equal(0);

        const check = await getJSON(baseURL, '/counter-read');
        expect(check.body.count).to.equal(0);
    });

    it('Sequence: increase twice → read returns 2', async () => {
        await getJSON(baseURL, '/counter-increase'); // 1
        await getJSON(baseURL, '/counter-increase'); // 2
        const res = await getJSON(baseURL, '/counter-read');
        expect(res.body.count).to.equal(2);
    });
});
