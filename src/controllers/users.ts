import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/apperror";
import User from "../models/user";
import Products from "../models/products";
import Orders from "../models/order";
import mongoose from "mongoose";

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

export const placeOrder = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.params.id;
  const { itmes } = req.body;

  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    const user = await User.findById(userId).populate("cart.items.product").session(session);

    if (!user) throw new AppError("User not found", 404);

    if (user.cart.items.length === 0) throw new AppError("Cart is empty", 400);

    //Prepare order items
    const orderItems = user.cart.items.map((item: any) => ({
      product: {
        _id: item.product._id,
        name: item.product.name,
        price: item.product.price,
      },
      quantity: item.quantity,
    }));

    // calculate total
    const totalAmount = orderItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);  // reduce()= Reduce the values of an array to a single value (going left-to-right)

    
  } catch (e) {
    next(e);
  }
};
