# 🌐 Creative Agency – Design & Branding

A **modern, responsive, and minimal contact form website** built with **HTML, CSS, and vanilla JavaScript**, powered by a **Node.js + Express backend** for handling form submissions, file uploads, and JSON-based logging.
Perfect for creative agencies and freelancers who want a sleek, functional contact interface with a touch of modern design.

---

## ✨ Live Demo

🔗 **[View Live Site](https://your-demo-link.com)**

---

## 🖼️ Preview

| Desktop View                                            | Mobile View                                           |
| ------------------------------------------------------- | ----------------------------------------------------- |
| ![Desktop Screenshot](./public/img/preview-desktop.png) | ![Mobile Screenshot](./public/img/preview-mobile.png) |

> 💡 Fully **responsive**, supports **dark mode**, and delivers a **modern UI** tailored for creative professionals.

---

## 🚀 Features

### 🌍 Frontend

- Built with **HTML5**, **CSS3**, and **vanilla JavaScript**
- Fully **responsive** layout with **dark mode** support
- Sleek and intuitive **contact form** with attachment uploads
- Smooth animations and visual feedback on submission

### ⚙️ Backend

- Powered by **Node.js + Express**
- **Multer** for secure file uploads
- **JSON-based storage** for form submissions (no external database)
- **Server-side validation** for clean and safe input
- Modular and scalable architecture for easy maintenance

---

## 🛠️ Tech Stack

**Frontend:**
`HTML` · `CSS` · `JavaScript (ES6)`

**Backend:**
`Node.js` · `Express` · `Multer`

**Development Tools:**
`Nodemon` · `ESLint`

---

## 📦 Installation

```
git clone https://github.com/ryanaxondev/creative-agency-site.git
cd creative-agency-site
npm install

# Run in development mode
npm run dev

# Or start normally
npm start
```

Then open in your browser:

```
http://localhost:3000/
```

---

## 🗂️ Project Structure

```
/creative-agency-site
│
├── public/          # Frontend assets (HTML, CSS, JS, images)
├── uploads/         # Uploaded files
├── logs/            # Stored logs (form submissions)
├── config/          # Path configurations
├── routes/          # Express routes
├── utils/           # Helper functions
├── server.js        # Main Express app
└── package.json     # Dependencies & scripts
```

---

## 🧩 API Endpoint

### **POST** `/submit-form`

Handles validated form submissions with optional file uploads.
All requests are processed asynchronously and safely logged.

**Content Type:** `multipart/form-data`

| Field        | Type   | Required | Description                        |
| ------------ | ------ | -------- | ---------------------------------- |
| `firstName`  | string | ✅       | User’s first name                  |
| `lastName`   | string | ✅       | User’s last name                   |
| `email`      | string | ✅       | Contact email address              |
| `message`    | string | ✅       | Message body                       |
| `attachment` | file   | ❌       | Optional file (image / PDF / text) |

**File Upload Rules:**

- Allowed: `image/jpeg`, `image/png`, `image/webp`, `application/pdf`, `text/plain`
- Max size: **5 MB**

**Response Example:**

```
{
  "success": true,
  "message": "Form submitted successfully."
}
```

---

## ⚙️ Environment Variables

| Variable        | Default       | Description                                      |
| --------------- | ------------- | ------------------------------------------------ |
| `PORT`          | `3000`        | Express server port                              |
| `LOG_DIR`       | `./logs`      | Directory for JSON logs                          |
| `UPLOAD_DIR`    | `./uploads`   | Directory for file uploads                       |
| `MAX_FILE_SIZE` | `5MB`         | File upload limit                                |
| `NODE_ENV`      | `development` | Environment mode (`development` or `production`) |

> 🧠 On startup, all required directories and files are created automatically if missing.

---

## 🧰 Development Scripts

| Command         | Description                                                   |
| --------------- | ------------------------------------------------------------- |
| `npm run dev`   | Start in **development mode** with **Nodemon**                |
| `npm start`     | Run in **production mode**                                    |
| `npm run lint`  | Run **ESLint** for consistent code quality                    |
| `npm run clean` | (Optional) Clear logs or uploads for a fresh test environment |

---

## 🧑‍🎨 Design Highlights

- Clean, minimal, and professional interface
- Built-in **dark mode**
- **Fully responsive** across all devices
- Lightweight architecture for fast performance
- Easy to deploy and maintain

---

## 🧑‍💻 Author

**Ryan Carter**
📧 [ryanaxondev@gmail.com](mailto:ryanaxondev@gmail.com)
🔗 [GitHub Profile](https://github.com/ryanaxondev)

---

## 📄 License

Licensed under the **MIT License**.
See the [LICENSE](LICENSE) file for details.

---

## 🚀 Deployment

Easily deploy to **Render**, **Vercel**, **Railway**, or any **Node.js-compatible VPS**.

```
npm install --production
npm start
```

Then open:

```
http://localhost:3000/
```

> ⚙️ **Hosting Notes:**
>
> - Static assets served from `/public`
> - Form submissions handled via `/submit-form`
> - Logs and uploads stored locally (consider S3 for production)
> - Secure validation and file handling included by default
