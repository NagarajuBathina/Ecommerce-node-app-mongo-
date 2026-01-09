import express from "express";
const router = express.Router();
import { allowRoles } from "../middleware/roles";
import { createProduct, updateProduct, fetchProducts } from "../controllers/products";

allowRoles("admin");

router.post("/products/create", createProduct);
router.patch("/products/update/:id", updateProduct);
router.get("/products/1", fetchProducts);

export default router;
