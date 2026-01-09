import express from "express";
const router = express.Router();
import { getUsers } from "../controllers/admin";
import { allowRoles } from "../middleware/roles";

router.get("/admin/users", allowRoles("admin"), getUsers);

export default router;
