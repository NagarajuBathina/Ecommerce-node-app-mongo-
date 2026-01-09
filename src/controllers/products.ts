import { Request, Response, NextFunction } from "express";
import Products from "../models/products";
import { AppError } from "../utils/apperror";

export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await Products.create(req.body);
    return res.status(201).json({ message: "Product created successfully" });
  } catch (e) {
    next(e);
  }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await Products.findByIdAndUpdate(req.params.id, req.body);
    return res.status(200).json({ message: "updated successfully" });
  } catch (e) {
    console.error(e);
    next(e);
  }
};

export const fetchProducts = async (req: Request, res: Response, next: NextFunction) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  try {
    const skip = (page - 1) * limit;
    const total = await Products.countDocuments();
    const products = await Products.find().skip(skip).limit(limit).sort({ createdAt: -1 });
    return res.status(200).json({
      data: products,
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
