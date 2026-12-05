import { Router } from "express";
import mongoose from "mongoose";
import auth from "../middleware/auth.js";
import VaultItem from "../models/VaultItem.js";
const router = Router();
router.use(auth);
const valid = (b) =>
  b &&
  typeof b.ciphertext === "string" &&
  b.ciphertext.length <= 20000 &&
  typeof b.iv === "string" &&
  b.iv.length <= 100 &&
  typeof b.salt === "string" &&
  b.salt.length <= 100;
router.get("/", async (req, res, next) => {
  try {
    const items = await VaultItem.find({ user: req.userId })
      .sort({ updatedAt: -1 })
      .select("_id ciphertext iv salt version updatedAt");
    res.json({ items });
  } catch (e) {
    next(e);
  }
});
router.post("/", async (req, res, next) => {
  try {
    if (!valid(req.body))
      return res.status(400).json({ message: "Invalid encrypted record" });
    const item = await VaultItem.create({ user: req.userId, ...req.body });
    res.status(201).json({ item });
  } catch (e) {
    next(e);
  }
});
router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id) || !valid(req.body))
      return res.status(400).json({ message: "Invalid request" });
    const item = await VaultItem.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { $set: req.body },
      { new: true },
    );
    if (!item) return res.status(404).json({ message: "Record not found" });
    res.json({ item });
  } catch (e) {
    next(e);
  }
});
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid record ID" });
    const item = await VaultItem.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });
    if (!item) return res.status(404).json({ message: "Record not found" });
    res.json({ message: "Deleted" });
  } catch (e) {
    next(e);
  }
});
export default router;
