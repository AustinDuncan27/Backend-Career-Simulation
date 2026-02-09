import express from "express";
import requireUser from "../middleware/requireUser.js";
import requireBody from "../middleware/requireBody.js";
import { createOrder, getAllOrdersByUser, getOrderById } from "../db/queries/orders.js";
import { addProductToOrder, getProductsByOrderId } from "../db/queries/orders_products.js";
import { getProductById } from "../db/queries/products.js";

const router = express.Router();

router.use(requireUser);

// attach req.order
router.param("id", async (req, res, next, id) => {
  const orderId = Number(id);
  if (!Number.isInteger(orderId) || orderId <= 0) {
    return res.status(400).send("Id must be a positive integer");
  }

  const order = await getOrderById(orderId);
  if (!order) return res.status(404).send("Order not found");

  req.order = order;
  next();
});

// GET /orders (all orders by logged-in user)
router.get("/", async (req, res, next) => {
  try {
    const orders = await getAllOrdersByUser(req.user.id);
    res.send(orders);
  } catch (err) {
    next(err);
  }
});

// POST /orders (create new order)
router.post("/", requireBody(["date"]), async (req, res, next) => {
  try {
    const { date, note = null } = req.body;
    const order = await createOrder({ date, note, userId: req.user.id });
    res.status(201).send(order);
  } catch (err) {
    next(err);
  }
});

// GET /orders/:id
router.get("/:id", async (req, res) => {
  // must ensure this order belongs to the user
  if (req.order.user_id !== req.user.id) return res.status(403).send("Forbidden");
  res.send(req.order);
});

router.post("/:id/products", requireBody(["product_id", "quantity"]), async (req, res, next) => {
  try {
    if (req.order.user_id !== req.user.id) return res.status(403).send("Forbidden");

    const productId = Number(req.body.product_id);
    const quantity = Number(req.body.quantity);

    if (!Number.isInteger(productId) || productId <= 0) return res.status(400).send("Invalid product_id");
    if (!Number.isInteger(quantity) || quantity <= 0) return res.status(400).send("Invalid quantity");

    const product = await getProductById(productId);
    if (!product) return res.status(404).send("Product not found");

    const added = await addProductToOrder({ orderId: req.order.id, productId, quantity });
    res.status(201).send(added);
  } catch (err) {
    next(err);
  }
});

router.get("/:id/products", async (req, res, next) => {
  try {
    if (req.order.user_id !== req.user.id) return res.status(403).send("Forbidden");
    const products = await getProductsByOrderId(req.order.id);
    res.send(products);
  } catch (err) {
    next(err);
  }
});

export default router;