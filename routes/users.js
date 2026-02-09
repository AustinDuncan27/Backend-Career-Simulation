import express from "express";
import bcrypt from "bcrypt";
import requireBody from "../middleware/requireBody.js";
import { createToken } from "../utils/jwt.js";
import { createUser, getUserByUsername } from "../db/queries/users.js";

const router = express.Router();

router.post("/register", requireBody(["username", "password"]), async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const existing = await getUserByUsername(username);
    if (existing) return res.status(409).send("Username already exists.");

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await createUser({ username, password: hashedPassword });

    const token = createToken({ id: user.id });
    res.status(201).send(token);  // Changed: send token as plain text
  } catch (err) {
    next(err);
  }
});

router.post("/login", requireBody(["username", "password"]), async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await getUserByUsername(username);
    if (!user) return res.status(401).send("Unauthorized");

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).send("Unauthorized");

    const token = createToken({ id: user.id });
    res.send(token);
  } catch (err) {
    next(err);
  }
});

export default router;