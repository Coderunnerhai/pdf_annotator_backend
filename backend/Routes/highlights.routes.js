import express from "express";
import auth from "../Middleware/auth.middleware.js";
import { createHighlight, getHighlightsByPdf, updateHighlight, deleteHighlight } from "../Controllers/Highlights.controller.js";

const router = express.Router();

router.post("/", auth, createHighlight);
router.get("/:pdfUuid", auth, getHighlightsByPdf);
router.put("/:uuid", auth, updateHighlight);
router.delete("/:uuid", auth, deleteHighlight);

export default router;