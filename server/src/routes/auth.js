import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import auth from "../middleware/auth.js";
const router = Router();
const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/",
});
router.post("/register", async (req, res, next) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    const password = String(req.body.password || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return res.status(400).json({ message: "Enter a valid email address" });
    if (password.length < 12)
      return res
        .status(400)
        .json({ message: "Account password must be at least 12 characters" });
    if (await User.exists({ email }))
      return res
        .status(409)
        .json({ message: "An account with this email already exists" });
    const user = await User.create({
      email,
      passwordHash: await bcrypt.hash(password, 12),
    });
    const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res
      .cookie("session", token, cookieOptions())
      .status(201)
      .json({ user: { id: user.id, email: user.email } });
  } catch (e) {
    next(e);
  }
});
router.post("/login", async (req, res, next) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    const user = await User.findOne({ email });
    if (
      !user ||
      !(await bcrypt.compare(
        String(req.body.password || ""),
        user.passwordHash,
      ))
    )
      return res.status(401).json({ message: "Invalid email or password" });
    const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res
      .cookie("session", token, cookieOptions())
      .json({ user: { id: user.id, email: user.email } });
  } catch (e) {
    next(e);
  }
});
router.post("/logout", (_req, res) => {
  res.clearCookie("session", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  res.json({ message: "Signed out" });
});
router.get("/me", auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select("email");
    if (!user) return res.status(401).json({ message: "Account not found" });
    res.json({ user: { id: user.id, email: user.email } });
  } catch (e) {
    next(e);
  }
});
export default router;
