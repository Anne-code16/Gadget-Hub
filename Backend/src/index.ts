import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import authRoutes from "./routes/authRoutes"
import userRoutes from "./routes/userRoutes"
import products from "./routes/productsRoute"
import paymentRoutes from "./routes/paymentRoute"
import carts from "./routes/cartRoutes"

import "./configs/db";

dotenv.config()


const app = express()
app.use(cors())
app.use(express.json())

const port = process.env.PORT || ""

app.listen(port, ()=>{
    console.log(`Server running on port http://localhost:${port}`)
})

app.use("/api/auth", authRoutes)
app.use("/api/payment", paymentRoutes);
app.use("/api", userRoutes)
app.use("/api/products", products)
app.use("/api/cart", carts)

app.get("/", (req,res)=>{
    res.send("Hello World")
})