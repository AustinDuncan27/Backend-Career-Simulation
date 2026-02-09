import db from "./client.js";
import bcrypt from "bcrypt";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const hashed = await bcrypt.hash("password123", 10);

  const {
    rows: [user],
  } = await db.query(
    `
    INSERT INTO users (username, password)
    VALUES ($1, $2)
    RETURNING *;
    `,
    ["demoUser", hashed]
  );

  const productData = [
    ["Protein Powder", "Whey protein", 39.99],
    ["Creatine", "Creatine monohydrate", 19.99],
    ["Shaker Bottle", "24oz shaker", 9.99],
    ["lifting belt", "leather belt", 49.99],
    ["bands", "band set", 14.99],
    ["foam roller", "recovery roller", 18.99],
    ["Pre Workout", "crazy boy juice", 49.99],
    ["lifting gloves", "hand savers", 11.99],
    ["gallon jug", "holding water container", 16.99],
    ["protein bars", "edible muscle bars", 29.99],
  ];

  const products = [];

  for (const product of productData) {
    const {
      rows: [createdProduct],
    } = await db.query(
      `
      INSERT INTO products (title, description, price)
      VALUES ($1, $2, $3)
      RETURNING *;
      `,
      product
    );
    products.push(createdProduct);
  }

  const {
    rows: [order],
  } = await db.query(
    `
    INSERT INTO orders (date, note, user_id)
    VALUES ($1, $2, $3)
    RETURNING *;
    `,
    ["2026-02-08", "seeded order", user.id]
  );

  for (let i = 0; i < 5; i++) {
    await db.query(
      `
      INSERT INTO orders_products (order_id, product_id, quantity)
      VALUES ($1, $2, $3);
      `,
      [order.id, products[i].id, i + 1]
    );
  }
}