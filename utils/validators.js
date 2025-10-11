// ==========================================================
// utils/validators.js — Form data validation utilities
// ==========================================================

/**
 * Validates contact form input for backend processing.
 * Returns an error message string if invalid, or null if valid.
 */
export function validateFormData({ firstName, lastName, email, message }) {
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Normalize all string inputs
    const fields = { firstName, lastName, email, message };
    for (const key in fields) {
        if (typeof fields[key] === "string") {
            fields[key] = fields[key].trim().replace(/\r\n/g, "\n");
        }
    }

    const { firstName: fn, lastName: ln, email: em, message: msg } = fields;

    // Required fields
    if (!fn || !ln || !em || !msg) {
        return "All fields are required.";
    }

    // Email format
    if (!EMAIL_REGEX.test(em)) {
        return "Invalid email address.";
    }

    // Length limits (basic spam & overflow protection)
    if (fn.length > 100 || ln.length > 100) {
        return "Name fields must be under 100 characters.";
    }

    if (msg.length > 2000) {
        return "Message is too long (max 2000 characters).";
    }

    // Validation passed
    return null;
}
