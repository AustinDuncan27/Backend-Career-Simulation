import express from "express";
import requireUser from "../middleware/requireUser.js";
import { getAllProducts, getProductById } from "../db/queries/products.js";
import { getUserOrdersByProduct } from "../db/queries/orders_products.js";

const router = express.Router();

router.param("id", async (req, res, next, id) => {
  const productId = Number(id);
  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).send("Id must be a positive integer");
  }

  const product = await getProductById(productId);
  if (!product) return res.status(404).send("Product not found");

  req.product = product;
  next();
});

router.get("/", async (req, res, next) => {
  try {
    const products = await getAllProducts();
    res.send(products);
  } catch (err) {
    next(err);
  }
});
router.get("/:id", async (req, res) => {
  res.send(req.product);
});

router.get("/:id/orders", requireUser, async (req, res, next) => {
  try {
    const orders = await getUserOrdersByProduct({
      userId: req.user.id,
      productId: req.product.id,
    });
    res.send(orders);
  } catch (err) {
    next(err);
  }
});

export default router;