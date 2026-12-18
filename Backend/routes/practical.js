const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const PRACTICAL_FOLDER = path.join(
    __dirname,
    "..",
    "demo-files",
    "Practicals"
);

// List practical files
router.get("/", (req, res) => {
    try {
        const files = [];

        function readFiles(folder, relativeFolder = "") {
            const items = fs.readdirSync(folder);

            items.forEach((item) => {
                const fullPath = path.join(folder, item);
                const relativePath = path.join(relativeFolder, item);
                const stat = fs.statSync(fullPath);

                if (stat.isDirectory()) {
                    readFiles(fullPath, relativePath);
                } else {
                    const key = "practicals/" + relativePath.replace(/\\/g, "/");

                    files.push({
                        name: item,
                        key: key,
                        s3_key: key,
                        size: stat.size,
                        size_bytes: stat.size,
                        lastModified: stat.mtime,
                        type: path.extname(item).toLowerCase()
                    });
                }
            });
        }

        if (fs.existsSync(PRACTICAL_FOLDER)) {
            readFiles(PRACTICAL_FOLDER);
        }

        res.json({
            success: true,
            mode: "demo",
            files: files
        });

    } catch (error) {
        console.error("Practical loading error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to load practicals."
        });
    }
});

// Generate local view URL
router.get("/url", (req, res) => {
    const key = req.query.key;

    if (!key || !key.startsWith("practicals/")) {
        return res.status(400).json({
            success: false,
            message: "Invalid practical file key."
        });
    }

    res.json({
        success: true,
        url: `http://localhost:5000/api/practical/file?key=${encodeURIComponent(key)}`
    });
});

// Generate local download URL
router.get("/download", (req, res) => {
    const key = req.query.key;

    if (!key || !key.startsWith("practicals/")) {
        return res.status(400).json({
            success: false,
            message: "Invalid practical file key."
        });
    }

    res.json({
        success: true,
        url: `http://localhost:5000/api/practical/file?key=${encodeURIComponent(key)}&mode=download`
    });
});

// View or download practical file
router.get("/file", (req, res) => {
    try {
        const key = req.query.key;

        if (!key || !key.startsWith("practicals/")) {
            return res.status(400).send("Invalid file key.");
        }

        const relativePath = key.replace(/^practicals\//, "");
        const filePath = path.resolve(PRACTICAL_FOLDER, relativePath);
        const basePath = path.resolve(PRACTICAL_FOLDER);

        if (!filePath.startsWith(basePath + path.sep)) {
            return res.status(403).send("Access denied.");
        }

        if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
            return res.status(404).send("Practical file not found.");
        }

        if (req.query.mode === "download") {
            return res.download(filePath);
        }

        res.sendFile(filePath);

    } catch (error) {
        console.error("Practical file error:", error);
        res.status(500).send("Unable to open practical file.");
    }
});

module.exports = router;
