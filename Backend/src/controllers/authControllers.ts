import { Request, Response } from "express";
import bcrypt from "bcrypt"
import { pool } from "../configs/db";
import { sendVerificationCodeEmail } from "../utils/sendEmails";
import jwt from "jsonwebtoken";
import  dotenv from "dotenv"
dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET || "";

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined");
}
// controllers/authControllers.ts
export const sendCode = async (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email is required" });

  // Generate verification code
  const code = Math.floor(100000 + Math.random() * 900000).toString();

  // Set expiration 10 minutes from now
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

  // Save code and expiration in DB
  await pool.query(
    "UPDATE users SET verification_code=$1, code_expires_at=$2 WHERE email=$3",
    [code, expiresAt, email]
  );

  try {
    await sendVerificationCodeEmail(email, code);
    res.json({ message: "Verification code sent to your email. Please check your inbox." });
  } catch (err) {
    console.error("Failed to send email:", err);
    return res.status(500).json({ message: "Failed to send verification code" });
  }
};

export async function registerUser(req: Request, res: Response) {
  const { full_name, email, password, code } = req.body;
  if (!full_name || !email || !password || !code) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const userResult = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
    if (userResult.rows.length > 0) {
      const user = userResult.rows[0];

      // Check verification code
      if (!user.verification_code || user.verification_code !== code) {
        return res.status(400).json({ message: "Invalid verification code" });
      }

      // Check expiration
      const now = new Date();
      if (user.code_expires_at && new Date(user.code_expires_at) < now) {
        return res.status(400).json({ message: "Verification code has expired" });
      }

      return res.status(400).json({ message: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user with empty verification code (code already used)
    const newUser = await pool.query(
      "INSERT INTO users (full_name, email, password) VALUES ($1, $2, $3) RETURNING id",
      [full_name, email, hashedPassword]
    );

    const userId = newUser.rows[0].id;

    // Create empty cart automatically
    await pool.query("INSERT INTO carts (user_id) VALUES ($1)", [userId]);

    return res.status(201).json({ message: "User registered successfully. You can now log in." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const userResult = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (userResult.rows.length === 0) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const user = userResult.rows[0];


    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, full_name: user.full_name },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    // 5️⃣ Send response
    return res.status(200).json({
      message: "Login successful ✅",
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export async function getUser(req:Request, res:Response){



  try {
    const users = await pool.query("SELECT * FROM users ORDER BY created_at DESC");

    res.status(200).json(users.rows)
  } catch (error) {
     console.error("Failed to get users:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function getUserById(req:Request, res:Response){
  const { id } = req.params;
  try {
    const userId = await pool.query(
      "SELECT * FROM users WHERE id = $1",
       [id]
      )
    res.send(userId.rows)
  } catch (error) {
 console.error("Failed to get user by ID:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}