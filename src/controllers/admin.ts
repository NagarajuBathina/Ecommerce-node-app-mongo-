import { Request, Response, NextFunction } from "express";
import User from "../models/user";

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  try {
    const skip = (page - 1) * limit;

    // Get total count
    const total = await User.countDocuments();

    // Get paginated data
    const users = await User.find().skip(skip).limit(limit).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "fetched successfully",
      data: users,
      pagenation: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (e) {
    next(e);
  }
};
