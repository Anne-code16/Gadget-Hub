import { Request, Response } from "express";
import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config()

const pool = new Pool({
  host: process.env.DB_HOST || "",
  port: Number(process.env.DB_PORT || ""),
  user: process.env.DB_USER || "",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "",
});

export const deleteUser = async (req: Request, res: Response) => {
  const { email } = req.params; // or req.body if you prefer

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const query = "DELETE FROM users WHERE email = $1 RETURNING *";
    const result = await pool.query(query, [email]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "User deleted successfully", user: result.rows[0] });
  } catch (err) {
    console.error("Error deleting user:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateAccount = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { full_name, email } = req.body;

  try {
    const result = await pool.query(
      `
      UPDATE users
      SET full_name = $1,
          email = $2,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $3
      RETURNING id, full_name, email, updated_at
      `,
      [full_name, email, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "Account updated successfully ✅",
      user: result.rows[0]
    });

  } catch (error) {
    console.error("Update error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
  
