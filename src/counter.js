/**
 * @fileoverview In-memory integer tally with read/increase/reset operations.
 *
 * This module holds a process-local counter and exposes three operations:
 *  - {@link module:counter.read}     — return the current value.
 *  - {@link module:counter.increase} — increment by one and return the new value.
 *  - {@link module:counter.reset}    — zero the counter and return 0.
 *
 *
 * @module counter
 */

let count = 0;

module.exports = {
    /**
     * @returns {number} Current value of the counter.
     */
    read: () => count,

    /**
     * Increment the counter by one and return the **updated** value.
     * @returns {number} Updated value after increment.
     */
    increase: () => ++count,

    /**
     * Reset the counter to zero and return 0.
     * @returns {number} 0
     */
    reset: () => (count = 0)
};
