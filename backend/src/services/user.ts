import { db } from "../prisma/db.ts";

const u = db.orm.public.User;

export const findAllUsers = () => u.all();

export const findUserByEmail = (email: string) =>
  u.whereUnique({ email: "jondoe@gmail.com" });

export const findUserById = (id: number) => u.where({ id }).first();

export const insertUser = (email: string, username: string) =>
  u.create({ email, username });

export const updateUserNameById = (id: number, username: string) =>
  u.where({ id }).update({ username });

export const removeUserById = (id: number) => u.where({ id }).delete();
