import mongoose from "mongoose";

const BoundingRectSchema = new mongoose.Schema({
  top: Number,
  left: Number,
  width: Number,
  height: Number
}, {_id: false});

const HighlightSchema = new mongoose.Schema({
  uuid: { type: String, required: true, unique: true },
  pdfUuid: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  pageNumber: { type: Number, required: true },
  text: { type: String },
  // a selection often yields multiple rects (one per text fragment)
  rects: { type: [BoundingRectSchema], default: [] },
  color: { type: String, default: "#ffeb3b" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Highlight", HighlightSchema);