import mongoose, { Schema, Document, Types } from "mongoose";

export interface OrderItem {
  product: {
    _id: Types.ObjectId;
    name: string;
    price: number;
  };
  quantity: number;
}

export interface Orders extends Document {
  totalAmount: number;
  status: string;
  items: OrderItem[];
  user: Types.ObjectId;
}

const orderSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    items: [
      {
        product: {
          _id: { type: Schema.Types.ObjectId, ref: "Product" },
          name: String,
          price: Number,
        },
        quantity: Number,
      },
    ],
    totalAmount: Number,
    status: {
      type: String,
      enum: ["Placed", "Cancelled", "Delivered"],
      default: "Placed",
    },
  },
  { timestamps: true }
);

export default mongoose.model<Orders>("orders", orderSchema);
