const db = require("../db/database");

const getAllFeedback = () => {
    const query = `
        SELECT * FROM feedback
        ORDER BY created_at DESC
    `;

    return db.prepare(query).all();
}

const addFeedback = (title, description, category, user_id) => {
    const query = `
        INSERT INTO feedback (title, description, category, user_id)
        VALUES (?, ?, ?, ?)
    `;

    return db.prepare(query).run(title, description, category, user_id);
}

const upVoteFeedback = (id) => {
    const query = `
        UPDATE feedback
        SET votes = votes + 1
        WHERE id = ?
    `;

    return db.prepare(query).run(id);
}

const deVoteFeedback = (id) => {
    const query = `
        UPDATE feedback
        SET votes = votes - 1
        WHERE id = ?
    `;

    return db.prepare(query).run(id);
}

const deleteFeedback = (id) => {
    const query = `
        DELETE FROM feedback
        WHERE id = ?
    `;

    return db.prepare(query).run(id);
}

const updateStatus = (id, status) => {
    const query = `
        UPDATE feedback
        SET status = ?
        WHERE id = ?
    `;

    return db.prepare(query).run(status, id);
}

module.exports = {
    getAllFeedback,
    addFeedback,
    upVoteFeedback,
    deleteFeedback,
    updateStatus,
    deVoteFeedback
};