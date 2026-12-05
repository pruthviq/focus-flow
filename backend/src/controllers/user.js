import supabase from "../config/supabase.js";
import { z } from "zod";
import { credentials } from "../schemas/auth.schema.js";

import {
  findAllUsers,
  findUserById,
  insertUser,
  removeUserById,
  updateUserNameById,
} from "../services/user.ts";

export const signup = async (req, res) => {
  const parsed = credentials.safeParse(req.body);
  try {
    if (!parsed.success)
      return res
        .status(400)
        .json({ error: z.flattenError(parsed.error).fieldErrors });
    const { error } = await supabase.auth.signUp(parsed.data);
    if (error)
      return res.status(error.status ?? 400).json({ error: error.message });
    res.status(201).json({ message: "Signed up!" });
  } catch (err) {
    res.status(500).json({ error: "Internal server Error!" });
  }
};

export const login = async (req, res) => {
  const parsed = credentials.safeParse(req.body);
  try {
    if (!parsed.success)
      return res
        .status(400)
        .json({ error: z.flattenError(parsed.error).fieldErrors });
    const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
    if (error)
      return res
        .status(
          error.code === "invalid_credentials" ? 401 : error.status || 500,
        )
        .json({ error: error });
    res
      .cookie("access_token", data.session.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "development",
        sameSite: "strict",
        maxAge: data.session.expires_in * 1000,
      })
      .status(200)
      .json({ message: "Login successful" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal server Error!" });
  }
};

// ref
export const getAllUsers = async (_, res) => {
  try {
    const users = await findAllUsers();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: "Internal server error", err });
  }
};

export const postUser = async (req, res) => {
  const { email, username } = req.body;

  if (!email || !username)
    return res.status(404).json({ error: "username and email required!" });

  try {
    await insertUser(email, username);
    res.status(201).json(user);
    console.log(email, username);
  } catch (err) {
    if (err.sqlState === "23505")
      res.status(409).json({ error: "Email already exists!", err });

    res.status(500).json({ error: "Internal server error", err });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.body;
  try {
    const user = await findUserById(id);
    if (!user) return res.status(404).json({ error: "User not found!" });
    await removeUserById(id);
    res.status(200).json({ message: "user deleted successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Internal server Error!" });
  }
};

export const putUser = async (req, res) => {
  const { id, username } = req.body;
  try {
    const user = await findUserById(id);
    if (!user) return res.status(404).json({ message: "User not found!" });
    await updateUserNameById(id, username);
    res.status(200).json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ error: "Internal server Error!" });
  }
};
