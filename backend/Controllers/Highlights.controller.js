import Highlight from "../Models/Highlight.model.js";
import { v4 as uuidv4 } from "uuid";

export async function createHighlight(req, res) {
  const { pdfUuid, pageNumber, text, rects, color } = req.body;
  if (!pdfUuid || pageNumber == null || !rects) return res.status(400).json({ message: "Missing fields" });
  try {
    const h = await Highlight.create({
      uuid: uuidv4(),
      pdfUuid,
      user: req.user._id,
      pageNumber,
      text,
      rects,
      color
    });
    res.status(201).json(h);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating highlight" });
  }
}

export async function getHighlightsByPdf(req, res) {
  const { pdfUuid } = req.params;
  try {
    const highlights = await Highlight.find({ pdfUuid, user: req.user._id }).sort({ pageNumber: 1, createdAt: 1 });
    res.json(highlights);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching highlights" });
  }
}

export async function updateHighlight(req, res) {
  const { uuid } = req.params;
  try {
    const highlight = await Highlight.findOne({ uuid, user: req.user._id });
    if (!highlight) return res.status(404).json({ message: "Highlight not found" });
    Object.assign(highlight, req.body);
    await highlight.save();
    res.json(highlight);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating highlight" });
  }
}

export async function deleteHighlight(req, res) {
  const { uuid } = req.params;
  try {
    const highlight = await Highlight.findOne({ uuid, user: req.user._id });
    if (!highlight) return res.status(404).json({ message: "Highlight not found" });
    await highlight.remove();
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting highlight" });
  }
}