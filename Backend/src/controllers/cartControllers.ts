import { Request, Response } from "express";
import { pool } from "../configs/db";

// Get cart by user id
export const getCartByUser = async (req: Request, res: Response) => {
  const { userId } = req.params;

  try {
    // Find cart id for user
    const cartRes = await pool.query("SELECT * FROM carts WHERE user_id = $1", [userId]);

    if (cartRes.rows.length === 0) {
      return res.status(404).json({ message: "Cart not found for this user" });
    }

    const cartId = cartRes.rows[0].id;

    // Get all items in cart with product info
    const itemsRes = await pool.query(
      `SELECT ci.id AS cart_item_id, p.name AS product_name, p.price, ci.quantity
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.cart_id = $1`,
      [cartId]
    );

    res.json({ cartId, items: itemsRes.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching cart" });
  }
};

// Add item to cart
export const addItemToCart = async (req: Request, res: Response) => {
  const { userId, productId, quantity } = req.body;

  try {
    // Get cart
    const cartRes = await pool.query(
      "SELECT * FROM carts WHERE user_id = $1",
      [userId]
    );

    if (cartRes.rows.length === 0) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const cartId = cartRes.rows[0].id;

    // Check if product already exists in cart
    const existingItem = await pool.query(
      "SELECT * FROM cart_items WHERE cart_id = $1 AND product_id = $2",
      [cartId, productId]
    );

    if (existingItem.rows.length > 0) {
      // Update quantity
      const updated = await pool.query(
        "UPDATE cart_items SET quantity = quantity + $1 WHERE cart_id = $2 AND product_id = $3 RETURNING *",
        [quantity, cartId, productId]
      );

      return res.json({
        message: "Quantity updated",
        item: updated.rows[0],
      });
    }

    // Insert new item
    const inserted = await pool.query(
      "INSERT INTO cart_items (cart_id, product_id, quantity) VALUES ($1,$2,$3) RETURNING *",
      [cartId, productId, quantity]
    );

    return res.status(201).json({
      message: "Item added to cart",
      item: inserted.rows[0],
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const updateCartItemQuantity = async (req: Request, res: Response) => {
  const { cartItemId, quantity } = req.body;

  try {
    if (quantity <= 0) {
      return res.status(400).json({ message: "Quantity must be greater than 0" });
    }

    const updated = await pool.query(
      "UPDATE cart_items SET quantity = $1 WHERE id = $2 RETURNING *",
      [quantity, cartItemId]
    );

    if (updated.rowCount === 0) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    return res.json({
      message: "Quantity updated successfully",
      item: updated.rows[0],
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const deletecart = async (req: Request, res: Response) => {
  
try {
  
} catch (error) {
  
}
}