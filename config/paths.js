// ==========================================================
// config/paths.js — Centralized static path definitions
// ==========================================================

import path from "path";
import { fileURLToPath } from "url";

// Resolve module directory (for ESM compatibility)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ----------------------------------------------------------
// Root & subdirectory paths
// ----------------------------------------------------------
export const ROOT_DIR = path.resolve(__dirname, "..");
export const UPLOAD_DIR = path.join(ROOT_DIR, "uploads");
export const LOG_DIR = path.join(ROOT_DIR, "logs");
export const LOG_FILE = path.join(LOG_DIR, "formLogs.json");
