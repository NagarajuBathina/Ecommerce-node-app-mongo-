import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/apperror";
import User from "../models/user";

export const addToCart = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.params.id;
  const { productId } = req.body;
  try {
    const user = await User.findById(userId);

    if (!user) throw new AppError("User not found", 404);

    const cartItems = user.cart.items;

    const index = cartItems.findIndex((i) => i.product.toString() === productId);

    if (index >= 0) {
      cartItems[index].quantity += 1;
    } else {
      cartItems.push({ product: productId, quantity: 1 });
    }

    await user.save();

    return res.status(200).json({ message: "Item added to cart", success: true });
  } catch (e) {
    next(e);
  }
};

export const removeFromCart = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.params.id;
  const productId = req.query.productId as string;

  try {
    const user = await User.findById(userId);

    if (!user) throw new AppError("User not found", 404);

    const updatedItems = user.cart.items.filter((item) => item.product.toString() !== productId); // filter() = Creates a new array with every element in an array that pass a test

    user.cart.items = updatedItems;
    await user.save();
    return res.status(200).json({ success: true, message: "Item removed from cart" });
  } catch (e) {
    next(e);
  }
};