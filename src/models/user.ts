import mongoose, { Schema, Document, Types } from "mongoose";
import bcrypt from "bcryptjs";

export interface CartItem {
  product: Types.ObjectId;
  quantity: number;
}

export interface User extends Document {
  name: string;
  email: string;
  password: string;
  role: "admin" | "user";
  cart: {
    items: CartItem[];
  };
  comparePassword(password: string): Promise<boolean>;
}

const userSchema = new Schema<User>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false }, // important
    role: { type: String, enum: ["admin", "user"], default: "user" },
    cart: {
      items: [
        {
          product: {
            type: Schema.Types.ObjectId,
            ref: "Products",
            required: true,
          },
          quantity: {
            type: Number,
            required: true,
          },
        },
      ],
    },
  },
  { timestamps: true }
);

// 🔐 Hash password before save
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

// 🔑 Compare password method
userSchema.methods.comparePassword = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

export default mongoose.model<User>("user", userSchema);
