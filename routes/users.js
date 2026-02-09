import express from "express";
import db from "#db/client";
import requireBody from "#middleware/requireBody";
import { createToken } from "#utils/jwt";
import bcrypt from "bcrypt";

const router = express.Router

router.post (
  "/register",
  requireBody(["username", "password"]),
  async (req, res, next) => {
    try {
      const { username, password} = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);
      const {
        rows: [user],
      }= await db.query (
        `
        INSERT INTO users (username, password)
        VALUES ($1, $2)
        RETURNING id, usernmane;
        `,
        [username,hashedPassword]
      );
      const token = createToken (user);
      res.status(201).send({token});
    } 
    catch (err) {
      next(err);
    }
  }
);

router.post( 
  "/login",
  requireBody(["username", "password"]),
  async (req, res, next) => {
    try {
      const {username, password} = req.body;

      const {
        rows: [userRow],
      } = await db.query (
        `
        SELECT id, username, password
        FROM users
        WHERE username= $1;
        `,
        [username]
      );

      if (!userRow) return res.status(401).send({ error: "invalid log in buddy boo"});

      const passwordMatches= await bcrypt.compare(password, userRow.password);
      if (!passwordMatches)
        return res.status(401).send({error: "invalid creds brah"});

      const token= createToken({id: userRow.id, username: userRow.username});
      res.send({ token });
    }
    catch (err) {
      next(err);
    }
  }
);

export default router;