import db from "#db/client";
import { createOrder } from "./queries/orders.js";
import { createProductInOrder } from "./queries/ordersProducts.js";
import { createProduct } from "./queries/products.js";
import { createUser } from "./queries/users.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const seedUser = { username: "seedGuy", password: "seedPassword" }
  await createUser(seedUser);

  const seedOrder = { date: "2025-01-30", note: "First order", userId: 1 };
  await createOrder(seedOrder);

  for (let productCount = 1; productCount <= 10; productCount++) {
    const price = (Math.floor(Math.random() * 10000) + 100)/100;
    const description = "This is a product";
    const title = `Product${productCount}`;
    const newProduct = { title, description, price }
    await createProduct(newProduct);
    if (productCount % 2 == 1) {
      const newProductOrder = {
        orderId: 1,
        productId: productCount,
        quantity: productCount + 2
      }
      await createProductInOrder(newProductOrder);
    }
  }
}
