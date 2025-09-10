import multer from "multer";
import path from "path";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";
import PDFModel from "../Models/PDF.model.js";
import dotenv from "dotenv";
dotenv.config();

const uploadDir = path.resolve(process.env.UPLOAD_DIR || "./uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const id = uuidv4();
    const ext = path.extname(file.originalname);
    cb(null, `${id}${ext}`);
  }
});

export const uploadMiddleware = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") return cb(new Error("Only PDFs allowed"));
    cb(null, true);
  },
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});

export async function uploadPDF(req, res) {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  try {
    const file = req.file;
    const pdfUuid = path.parse(file.filename).name;
    const record = await PDFModel.create({
      uuid: pdfUuid,
      filename: file.filename,
      originalName: file.originalname,
      path: file.path,
      owner: req.user._id,
      title: file.originalname
    });
    res.json({ message: "Uploaded", pdf: record });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upload failed" });
  }
}

export async function listPDFs(req, res) {
  try {
    const list = await PDFModel.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error listing PDFs" });
  }
}

export async function renamePDF(req, res) {
  const { uuid } = req.params;
  const { title } = req.body;
  try {
    const pdf = await PDFModel.findOne({ uuid, owner: req.user._id });
    if (!pdf) return res.status(404).json({ message: "PDF not found" });
    pdf.title = title;
    await pdf.save();
    res.json({ message: "Renamed", pdf });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error renaming" });
  }
}

export async function deletePDF(req, res) {
  const { uuid } = req.params;
  try {
    const pdf = await PDFModel.findOne({ uuid, owner: req.user._id });
    if (!pdf) {
      return res.status(404).json({ message: "PDF not found or not owned by user" });
    }

    const filePath = path.join(uploadDir, pdf.filename);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log("✅ File deleted:", filePath);
    } else {
      console.warn("⚠️ File not found on disk:", filePath);
    }

    await pdf.deleteOne();
    return res.json({ message: "Deleted" });

  } catch (err) {
    console.error("❌ DeletePDF Error:", err);
    return res.status(500).json({ message: "Error deleting", error: err.message });
  }
}
