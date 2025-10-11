// ==========================================================
// server.js — Stable Express Server Entry Point
// ==========================================================

import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import formRoutes from "./routes/formRoutes.js";
import { ensureDirectories } from "./utils/fileUtils.js";
import { LOG_FILE } from "./config/paths.js";

// ----------------------------------------------------------
// Runtime constants
// ----------------------------------------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 3000;

// ----------------------------------------------------------
// Initialize Express app
// ----------------------------------------------------------
const app = express();

// Core middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ----------------------------------------------------------
// Static file serving
// ----------------------------------------------------------
app.use(express.static(path.join(__dirname, "public")));

// SPA fallback (for frontend routes)
app.get("*", (req, res, next) => {
    if (req.accepts("html")) {
        res.sendFile(path.join(__dirname, "public", "index.html"));
    } else {
        next();
    }
});

// ----------------------------------------------------------
// Error handler
// ----------------------------------------------------------
app.use((err, req, res, next) => {
    console.error("❌ Unhandled Error:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
});

// ----------------------------------------------------------
// Wait until log file is fully ready (sync-safe variant)
// ----------------------------------------------------------
async function prepareEnvironment() {
    await ensureDirectories();

    // Force file readiness by reading + writing once synchronously
    try {
        fs.accessSync(LOG_FILE, fs.constants.R_OK | fs.constants.W_OK);
    } catch {
        fs.writeFileSync(LOG_FILE, "[]", "utf-8");
    }
}

// ----------------------------------------------------------
// Bootstrap and listen
// ----------------------------------------------------------
(async () => {
    try {
        console.log("🔧 Preparing environment...");
        await prepareEnvironment();

        console.log("✅ Environment ready. Mounting routes...");
        app.use("/", formRoutes);

        app.listen(PORT, () => {
            console.log(`🚀 Server running at http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("❌ Server failed to start:", err);
        process.exit(1);
    }
})();
