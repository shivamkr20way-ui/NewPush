const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();
const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);
const Item = mongoose.models.Item || mongoose.model("Item", itemSchema);

router.get("/", async (req, res) => {
  const items = await Item.find().sort({ createdAt: -1 }).lean();
  res.json(items);
});

router.post("/", async (req, res) => {
  const { name } = req.body;

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ error: "A non-empty name is required." });
  }

  const item = await Item.create({ name });
  return res.status(201).json(item);
});

module.exports = router;
