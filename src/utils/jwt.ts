import jwt from "jsonwebtoken";
import { ACCESS_TOKEN } from "./keys";

export const generateToken = (id: string, role: string) => {
  return jwt.sign({ id, role }, ACCESS_TOKEN, {
    expiresIn: "7d",
  });
};
