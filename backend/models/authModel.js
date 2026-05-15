const db = require("../db/database");

const signUp = (name, email, password) => {
    const query = `
        INSERT INTO users(name, email, password)
        VALUES (?, ?, ?)
    `;

    return db.prepare(query).run(name, email, password);
}

const login = (email) => {
    const query = `
        SELECT * FROM users
        WHERE email = ?
    `;

    return db.prepare(query).get(email);
}

module.exports = {
    signUp,
    login
}