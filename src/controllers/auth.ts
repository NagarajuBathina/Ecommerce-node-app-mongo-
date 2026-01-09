import { Request, Response, NextFunction } from "express";
import User from "../models/user";
import { generateToken } from "../utils/jwt";
import { AppError } from "../utils/apperror";

export const register = async (req: Request, res: Response, next: NextFunction) => {
  const { email } = req.body;
  try {
    const isExist = await User.findOne({ email });
    if (isExist) throw new AppError("email already exist", 400);

    const user = await User.create(req.body);
    return res.status(201).json({ message: "user created successsfully", data: user });
  } catch (e) {
    next(e);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email }).select("+password");
    if (!user) throw new AppError("invalid credentials", 400);
    const isMatch = await user.comparePassword(password);
    if (!isMatch) throw new AppError("invalid credentials", 400);
    return res
      .status(200)
      .json({ message: "successfully loggedin", data: user, token: generateToken(user._id.toString(), user.role) });
  } catch (e) {
    next(e);
  }
};
