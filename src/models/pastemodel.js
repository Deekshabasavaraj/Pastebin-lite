const pool = require("./db");

const createPaste = async ({
    id,
    content,
    syntax,
    visibility,
    expiresAt,
    userId,
}) => {
    const query = `
    INSERT INTO pastes (id, content, syntax, visibility, expires_at, user_id)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *;
  `;

    const values = [id, content, syntax, visibility, expiresAt, userId];

    const result = await pool.query(query, values);
    return result.rows[0];
};

const getPasteById = async (id) => {
    const query = `SELECT * FROM pastes WHERE id = $1`;
    const result = await pool.query(query, [id]);
    return result.rows[0];
};

module.exports = {
    createPaste,
    getPasteById,
};
