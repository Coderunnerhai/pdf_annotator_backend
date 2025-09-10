import mongoose from "mongoose";

const PDFSchema = new mongoose.Schema({
  uuid: { type: String, required: true, unique: true },
  filename: { type: String, required: true },
  originalName: { type: String },
  path: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("PDF", PDFSchema);