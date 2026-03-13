import {Router} from "express";
import { getUser, getUserById, loginUser, registerUser, sendCode } from "../controllers/authControllers";
import { authenticateJWT } from "../middlewares/authMiddleware";

const router = Router()

router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/users", authenticateJWT, getUser)
router.post("/send-code", sendCode)
router.get("/:id",authenticateJWT, getUserById)

export default router