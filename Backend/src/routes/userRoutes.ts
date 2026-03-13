import express from "express";
import { deleteUser, updateAccount } from "../controllers/userControllers";

const router = express.Router();

router.delete("/users/:email", deleteUser);
router.put("/users/:id", updateAccount);

export default router;