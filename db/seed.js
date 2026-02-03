import db from "#db/client";
import { createUser } from "./queries/users.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const seedUser = { username: "seedGuy", password: "seedPassword" }
  await createUser(seedUser);

  for ()
}
