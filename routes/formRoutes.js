// ==========================================================
// routes/formRoutes.js — Form handling & upload logic
// ==========================================================

import express from "express";
import multer from "multer";
import path from "path";
import crypto from "crypto";
import { saveLog } from "../utils/fileUtils.js";
import { validateFormData } from "../utils/validators.js";
import { UPLOAD_DIR } from "../config/paths.js";

const router = express.Router();

// ----------------------------------------------------------
// Multer Storage Configuration
// Generates unique filenames while preserving extensions
// ----------------------------------------------------------
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const uniqueName = crypto.randomBytes(16).toString("hex") + ext;
        cb(null, uniqueName);
    },
});

// ----------------------------------------------------------
// Allowed File Types & Upload Settings
// ----------------------------------------------------------
const ALLOWED_MIME_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/pdf",
    "text/plain",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
    fileFilter: (req, file, cb) => {
        if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
            return cb(
                new Error("Invalid file type. Only images, PDFs, or text files are allowed.")
            );
        }
        cb(null, true);
    },
});

// ----------------------------------------------------------
// POST /submit-form
// Handles contact form submission with optional attachment
// ----------------------------------------------------------
router.post("/submit-form", (req, res, next) => {
    upload.single("attachment")(req, res, async (err) => {
        try {
            // Handle Multer-related errors
            if (err instanceof multer.MulterError) {
                if (err.code === "LIMIT_FILE_SIZE") {
                    return res.status(400).json({
                        success: false,
                        message: "File is too large. Maximum allowed size is 5MB.",
                    });
                }
                return res.status(400).json({ success: false, message: err.message });
            } else if (err) {
                return res.status(400).json({ success: false, message: err.message });
            }

            const { firstName, lastName, email, message } = req.body;
            const file = req.file;

            // Validate form data
            const validationError = validateFormData({
                firstName,
                lastName,
                email,
                message,
            });
            if (validationError) {
                return res.status(400).json({ success: false, message: validationError });
            }

            // Construct log entry
            const logEntry = {
                id: Date.now(),
                firstName,
                lastName,
                email,
                message,
                file: file
                    ? {
                          originalName: file.originalname,
                          savedAs: file.filename,
                          size: file.size,
                          mimeType: file.mimetype,
                      }
                    : null,
                createdAt: new Date().toISOString(),
            };

            // Persist log entry
            await saveLog(logEntry);

            return res.status(200).json({
                success: true,
                message: "Form submitted successfully.",
            });
        } catch (error) {
            console.error("❌ Form submission failed:", error);
            return res.status(500).json({
                success: false,
                message: "Internal server error.",
            });
        }
    });
});

export default router;
