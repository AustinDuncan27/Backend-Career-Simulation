import db from '../client.js';

export const createUser = async ({ username, password }) => {
  const sql = `
    INSERT INTO users (username, password)
    VALUES ($1, $2)
    RETURNING username
  `;

  const { rows: [user] } = await db.query(sql, [username, password]);
  console.log(user);
  return user;
}