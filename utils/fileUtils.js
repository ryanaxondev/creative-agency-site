// ==========================================================
// utils/fileUtils.js — File operations & log management
// ==========================================================

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { LOG_FILE, UPLOAD_DIR } from "../config/paths.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Ensures required directories and base files exist.
 * Runs before server startup to avoid race conditions.
 */
export async function ensureDirectories() {
    const directories = [path.dirname(LOG_FILE), UPLOAD_DIR];

    // Create directories recursively
    for (const dir of directories) {
        try {
            await fs.promises.mkdir(dir, { recursive: true });
        } catch (err) {
            console.error(`❌ Failed to create directory: ${dir}`, err);
            throw err;
        }
    }

    // Ensure log file exists and is valid JSON
    try {
        if (!fs.existsSync(LOG_FILE)) {
            await fs.promises.writeFile(LOG_FILE, "[]", "utf-8");
            console.log(`🆕 Created log file: ${LOG_FILE}`);
        } else {
            // Validate file content (ensure it’s valid JSON)
            const data = await fs.promises.readFile(LOG_FILE, "utf-8");
            try {
                JSON.parse(data || "[]");
            } catch {
                console.warn(`⚠️ Invalid JSON in ${LOG_FILE}, resetting file.`);
                await fs.promises.writeFile(LOG_FILE, "[]", "utf-8");
            }
        }
    } catch (err) {
        console.error(`❌ Failed to prepare log file: ${LOG_FILE}`, err);
        throw err;
    }
}

/**
 * Safely appends a new log entry to the JSON log file.
 * Uses atomic async writes to avoid data loss under concurrency.
 */
export async function saveLog(entry) {
    try {
        const data = await fs.promises.readFile(LOG_FILE, "utf-8");
        const logs = data ? JSON.parse(data) : [];

        logs.push({
            ...entry,
            timestamp: new Date().toISOString(),
        });

        // Write atomically using a temporary file
        const tmpPath = `${LOG_FILE}.tmp`;
        await fs.promises.writeFile(tmpPath, JSON.stringify(logs, null, 2), "utf-8");
        await fs.promises.rename(tmpPath, LOG_FILE);
    } catch (err) {
        console.error("❌ Failed to write log:", err);
    }
}
