import { Request, Response } from "express";
import { pool } from "../configs/db";
import { Product } from "../types/products";

export const createProducts = async (req: Request, res:Response) => {
  try {
    const { name, price, color, image_url, category,rating, description } = req.body as Product

    if(!name|| !price || !color || !image_url || !category || !rating || !description){
        return res.status(400).json({ message: "All fields are required" });
    }

    const existingProduct = await pool.query(
        "SELECT * FROM products WHERE name = $1",
        [name]
    )
    if(existingProduct.rows.length > 0){
        return res.status(400).json({ message: "Product already exists" });
    }
    const products = await pool.query(
        "INSERT INTO products (name, price, color, image_url, category, rating, description) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
        [name, price, color, image_url, category,rating, description]
    )

    return res.status(201).json({
      message: "Product created ✅",
      product: products.rows[0]
    });
    
      } catch (error) {
        return res.status(500).json({ message: "Error creating product" });
      }
}

export const getProducts = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY created_at DESC");
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("Get products error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getProductsById = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error fetching product" });
  }
};

export const deleteProduct = async (_req: Request, res: Response) => {
  const { id } = _req.params;

  if (!id) {
    return res.status(400).json({ message: "Product ID is required" });
  }
  try {
    const query = await pool.query("DELETE FROM products WHERE id = $1 RETURNING *", [id]);
    if (query.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    return res.status(200).json({ message: "Product deleted successfully", product: query.rows[0] });
  } catch (error) {
    console.error("Get products error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export const updateProduct = async (req: Request, res: Response) =>{
  const {id} = req.params
  const { name, description, price, image_url, rating, color } = req.body as Product

   if(!name|| !price || !color || !image_url || !description || !rating){
        return res.status(400).json({ message: "All fields are required" });
    }
    try {
        const result = await pool.query(`UPDATE products
          SET name = $1,
              description = $2,
              price = $3,
              image_url = $4, 
              rating = $5,
              color = $6,
              updated_at = CURRENT_TIMESTAMP
          WHERE id = $7
          RETURNING id, name, description, price, image_url , rating, color, updated_at
          
          `
          , [name, description, price, image_url, rating, color, id])

          return res.status(200).json({
            message: "Product updated successfully ✅",
            product: result.rows[0]
          });
    } catch (error) {
        return res.status(500).json({ message: "Error updating product" });
    }
}