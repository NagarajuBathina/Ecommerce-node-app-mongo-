import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ACCESS_TOKEN } from "../utils/keys";
import { AppError } from "../utils/apperror";

const auth = async (req: Request, res: Response, next: NextFunction) => {
  let token = req.headers.authorization;

  if (!token || !token.startsWith("Bearer ")) throw new AppError("Unauthorized: No token provided", 500);

  token = token.split(" ")["1"];

  try {
    const decoded = jwt.verify(token, ACCESS_TOKEN);
    (req as any).user = decoded; // attach user to req
    next();
  } catch (e) {
    next(e);
  }
};

export default auth;
