import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import authRoutes from "./Routes/auth.routes.js";
import pdfsRoutes from "./Routes/pdfs.routes.js";
import highlightsRoutes from "./Routes/highlights.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

// serve uploaded pdfs statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/pdfs", pdfsRoutes);
app.use("/api/highlights", highlightsRoutes);

const PORT = process.env.PORT || 5100;
mongoose.connect(process.env.MONGO_URI, { })
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  })
  .catch(err => {
    console.error("Mongo connection error:", err);
  });