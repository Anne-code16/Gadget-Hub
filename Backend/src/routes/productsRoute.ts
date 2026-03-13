import { Router } from "express";
import { getProducts,updateProduct, getProductsById, createProducts, deleteProduct } from "../controllers/productsControllers";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProductsById);
router.post("/", createProducts);
router.delete("/delete/:id", deleteProduct);
router.put("/update/:id", updateProduct);

export default router;