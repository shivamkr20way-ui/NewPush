require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const itemsRouter = require("./routes/items");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
app.use("/api/items", itemsRouter);

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error." });
});

async function start() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("MONGO_URI environment variable is required.");
  }

  await mongoose.connect(mongoUri, {
    dbName: process.env.MONGO_DB_NAME || "NewPush",
  });

  app.listen(port, () => {
    console.log(`API listening on port ${port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start API:", error);
  process.exit(1);
});
