import mongoose, { Schema, Document } from "mongoose";

export interface Products extends Document {
  name: string;
  price: number;
  description: string;
  stock: number;
}

const productSchema = new Schema<Products>(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: false },
    stock: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<Products>("Products", productSchema);
