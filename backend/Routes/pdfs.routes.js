import express from "express";
import auth from "../Middleware/auth.middleware.js";
import { uploadMiddleware, uploadPDF, listPDFs, renamePDF, deletePDF } from "../Controllers/PDFs.controller.js";

const router = express.Router();

router.post("/upload", auth, uploadMiddleware.single("file"), uploadPDF);
router.get("/list", auth, listPDFs);
router.put("/rename/:uuid", auth, renamePDF);
router.delete("/delete/:uuid", auth, deletePDF);

export default router;