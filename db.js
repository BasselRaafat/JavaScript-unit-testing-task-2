/**
 * db.js
 * A simple in-memory database simulation.
 * In a real project this would be a connection to MySQL, PostgreSQL, MongoDB, etc.
 * We keep it simple here so the tests can focus on mocking — not DB setup.
 */

let connected = false;

// In-memory store — acts like a DB table
const store = {
	users: [
		{ id: 1, name: "Sara Ahmed", email: "sara@example.com", role: "admin" },
		{ id: 2, name: "Karim Nour", email: "karim@example.com", role: "viewer" },
		{ id: 3, name: "Layla Hassan", email: "layla@example.com", role: "viewer" },
	],
	nextId: 4,
};

const db = {
	find: async (id) => {},
	insert: async (item) => {},
	get: async (id) => {},
	set: async (id) => {},
};

module.exports = db;
