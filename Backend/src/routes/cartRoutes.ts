import { Router } from "express";
import { getCartByUser, addItemToCart,updateCartItemQuantity } from "../controllers/cartControllers";

const router = Router();

router.get("/:userId", getCartByUser);
router.post("/", addItemToCart);
router.patch("/", updateCartItemQuantity);

export default router;
