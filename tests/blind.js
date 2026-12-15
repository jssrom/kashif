/*
 * SEALED BLIND SET — the honest accuracy number.
 *
 * Rules for this file:
 *  1. Only add messages that came from real reports (GitHub issues, family and
 *     friends' submissions), with names, numbers and account numbers removed.
 *  2. Never read this file while writing or changing rules.
 *  3. Before changing ANY rule because of a message here, run
 *       node tests/measure.js
 *     and write the "Blind set" line into CHANGELOG.md. That first number is the
 *     one to report. After that, move the messages to corpus.js and start a new
 *     sealed set.
 *
 * It is empty until the first real reports arrive.
 */
const SCAMS = [];
const LEGIT = [];
module.exports = { SCAMS, LEGIT };
