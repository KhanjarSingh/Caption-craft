const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const cors = require("cors");
const dotenv = require("dotenv");
const { spawn } = require("child_process");

dotenv.config();


const app = express();
const PORT = process.env.PORT || 8000;
app.use(cors())

const PYTHON_CMD = process.env.PYTHON_CMD || "python3";
const UPLOAD_DIR = path.resolve(__dirname, "uploads");

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("video/")) {
            cb(null, true);
        } else {
            cb(new Error("Only video files are allowed!"), false);
        }
    },
    limits: { fileSize: 200 * 1024 * 1024 }
});

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(UPLOAD_DIR, {
    setHeaders: (res, path, stat) => {
        res.set('Access-Control-Allow-Origin', '*');
        res.set('Cross-Origin-Resource-Policy', 'cross-origin');
    }
}));



app.post("/api/upload", upload.single("video"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
    }
    console.log("Uploaded:", req.file.path);

    res.json({
        message: "File uploaded successfully",
        filename: req.file.filename,
        path: req.file.path,
        size: req.file.size
    });
});


app.post("/api/generate-captions", (req, res) => {
    const { filename, language = 'en' } = req.body;
    if (!filename) return res.status(400).json({ error: "filename required" });

    const filePath = path.resolve(UPLOAD_DIR, filename);
    if (!filePath.startsWith(UPLOAD_DIR) || !fs.existsSync(filePath)) {
        return res.status(400).json({ error: "Invalid filename" });
    }

    console.log(`Generating ${language} captions for:`, filePath);

    const python = spawn(PYTHON_CMD, ["transcribe.py", filePath, language], { env: process.env });

    let stdout = "";
    let stderr = "";

    python.stdout.on("data", (d) => (stdout += d.toString()));
    python.stderr.on("data", (d) => {
        stderr += d.toString();
        console.error("[PY] ", d.toString());
    });

    python.on("close", (code) => {
        if (code !== 0) {
            return res.status(500).json({ error: "Caption generation failed", details: stderr || stdout });
        }
        try {
            const captions = JSON.parse(stdout);
            return res.json({ message: "Captions generated successfully", captions });
        } catch (e) {
            console.error("Failed to parse JSON:", e, stdout);
            return res.status(500).json({ error: "Failed to parse captions", details: stdout });
        }
    });
});


app.get("/api/health", (req, res) => {
    res.json({ status: "OK", message: "Backend running" });
});

app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
    console.log(`📁 Uploads: ${path.resolve("uploads")}`);
});
