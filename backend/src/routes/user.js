import express from "express";

import {
  deleteUser,
  getAllUsers,
  login,
  postUser,
  putUser,
  signup,
} from "../controllers/user.js";

const router = express.Router();

router.get("/", getAllUsers);
router.post("/", postUser);
router.post("/signup", signup);
router.post("/login", login);
router.put("/", putUser);
router.delete("/", deleteUser);

export default router;
