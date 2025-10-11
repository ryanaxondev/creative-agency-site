// ==========================================================
// MAIN SCRIPT (Form Submission + Attachment Feature)
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".contact-form");
    const attachButton = document.getElementById("btn-attach");
    const fileInput = document.getElementById("attachment-file-input");
    const attachmentText = document.getElementById("attachment-text");

    // ==========================================================
    // Form Validation
    // ==========================================================

    function validateForm() {
        let isValid = true;
        const fields = form.querySelectorAll("input[required], textarea[required]");

        // Reset any previous errors
        form.querySelectorAll(".error-message").forEach((el) => el.remove());
        fields.forEach((f) => {
            f.classList.remove("input-error");
            f.removeAttribute("aria-invalid");
        });

        fields.forEach((field) => {
            const value = field.value.trim();
            if (!value) {
                setFieldError(field, "This field is required.");
                isValid = false;
                return;
            }

            if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                setFieldError(field, "Please enter a valid email address.");
                isValid = false;
            }
        });

        return isValid;
    }

    /**
     * Display an inline validation message below a field.
     */
    function setFieldError(field, message) {
        field.classList.add("input-error");
        field.setAttribute("aria-invalid", "true");

        const error = document.createElement("div");
        error.className = "error-message";
        error.textContent = message;
        field.insertAdjacentElement("afterend", error);
    }

    // ==========================================================
    // File Attachment (client-side validation)
    // ==========================================================
    const ALLOWED_TYPES = [
        "image/png",
        "image/jpeg",
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    const MAX_FILE_SIZE_MB = 5;

    if (attachButton && fileInput && attachmentText) {
        attachButton.addEventListener("click", () => fileInput.click());

        fileInput.addEventListener("change", () => {
            if (fileInput.files.length > 0) {
                const file = fileInput.files[0];

                // Type check
                if (!ALLOWED_TYPES.includes(file.type)) {
                    showNotification("❌ Unsupported file type.", "error");
                    fileInput.value = "";
                    attachmentText.textContent = "Add attachment";
                    return;
                }

                // Size check (5 MB limit)
                const sizeMB = file.size / (1024 * 1024);
                if (sizeMB > MAX_FILE_SIZE_MB) {
                    showNotification("❌ File size exceeds 5MB limit.", "error");
                    fileInput.value = "";
                    attachmentText.textContent = "Add attachment";
                    return;
                }

                // Show file name (shortened)
                const fileName = file.name;
                const maxLen = 20;
                attachmentText.textContent =
                    fileName.length > maxLen ? `${fileName.slice(0, maxLen - 3)}...` : fileName;
            } else {
                attachmentText.textContent = "Add attachment";
            }
        });
    }

    // ==========================================================
    // Form Submission
    // ==========================================================
    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            // Clear old messages
            form.querySelectorAll(".error-message").forEach((el) => el.remove());
            document.querySelectorAll(".toast-message").forEach((t) => t.remove());

            if (!validateForm()) return;

            const formData = new FormData(form);

            try {
                const response = await fetch(form.action, {
                    method: "POST",
                    body: formData,
                });

                if (response.ok) {
                    showNotification("✅ Thanks for contacting us! We’ll reply soon.", "success");
                    form.reset();
                    if (attachmentText) attachmentText.textContent = "Add attachment";
                } else {
                    const resData = await response.json().catch(() => null);
                    const message =
                        resData?.message || "❌ Something went wrong. Please try again later.";
                    showNotification(message, "error");
                }
            } catch (error) {
                console.error("Form submission error:", error);
                showNotification("❌ Network error. Please check your connection.", "error");
            }
        });
    }

    // ==========================================================
    // Helper: Toast-style notification messages
    // ==========================================================
    /**
     * Display a temporary toast message at the bottom of the viewport.
     * @param {string} message - Message text
     * @param {'success'|'error'|'info'} type - Message type
     */
    function showNotification(message, type = "info") {
        const toast = document.createElement("div");
        toast.className = `toast-message ${type}`;
        toast.setAttribute("role", "alert");
        toast.textContent = message;

        // Positioning: stack multiple toasts vertically
        const existingToasts = document.querySelectorAll(".toast-message.visible").length;
        toast.style.bottom = `${existingToasts * 60 + 20}px`;

        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add("visible"), 100);

        // Auto remove after transition
        toast.addEventListener("transitionend", () => {
            if (!toast.classList.contains("visible")) toast.remove();
        });

        setTimeout(() => toast.classList.remove("visible"), 3500);
    }
});
