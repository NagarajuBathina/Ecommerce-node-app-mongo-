import express from "express";
import { addToCart, removeFromCart } from "../controllers/users";
import { allowRoles } from "../middleware/roles";
const router = express.Router();

allowRoles("user");

router.post("/user/addItem/:id", addToCart);
router.delete("/user/removeItem/:id", removeFromCart);

export default router;
